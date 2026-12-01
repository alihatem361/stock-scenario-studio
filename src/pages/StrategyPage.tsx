import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronRight, RotateCcw } from 'lucide-react'
import { Button, ChangeBadge, PageHeader, SectionCard } from '@/components/ui/Primitives'
import { COMPANIES } from '@/data/market'
import { isUsdHedge } from '@/data/usd-radar'
import { getStrategyAnswers, saveStrategyAnswers } from '@/lib/labs-store'
import { useThemeLang } from '@/lib/theme-lang'

interface Question {
  id: string
  q: string
  qAr: string
  options: { value: string; label: string; labelAr: string }[]
}

const QUESTIONS: Question[] = [
  {
    id: 'goal',
    q: 'What is your primary objective on the EGX?',
    qAr: 'ما هو هدفك الرئيسي من الاستثمار في البورصة المصرية؟',
    options: [
      { value: 'income', label: 'Steady cash dividends & preservation', labelAr: 'توزيعات نقدية مستقرة وحفظ رأس المال' },
      { value: 'hedge', label: 'Protect purchasing power against EGP/inflation', labelAr: 'حماية القوة الشرائية ضد التضخم وسعر الصرف' },
      { value: 'growth', label: 'Long-term capital compounding & earnings growth', labelAr: 'تنمية رأس المال على المدى الطويل ونمو الأرباح' },
    ],
  },
  {
    id: 'horizon',
    q: 'What is your typical holding horizon?',
    qAr: 'ما هو الأفق الزمني المعتاد لاستثماراتك؟',
    options: [
      { value: 'short', label: '3 – 12 months (tactical)', labelAr: '3 إلى 12 شهراً (تكتيكي)' },
      { value: 'medium', label: '1 – 3 years (cycle positioning)', labelAr: '1 إلى 3 سنوات (دورة اقتصادية)' },
      { value: 'long', label: '3+ years (compounding)', labelAr: 'أكثر من 3 سنوات (نمو تراكمي)' },
    ],
  },
  {
    id: 'risk',
    q: 'How much price drawdown are you comfortable holding through?',
    qAr: 'ما حجم التراجع السعري الذي يمكنك تحمّله دون قلق؟',
    options: [
      { value: 'low', label: 'Low (< 10%) — prefer low debt & high ROE', labelAr: 'منخفض (أقل من 10%) — أفضل الديون المنخفضة والعائد المستقر' },
      { value: 'moderate', label: 'Moderate (10% – 20%) — balanced quality', labelAr: 'متوسط (10% – 20%) — توازن بين الجودة والنمو' },
      { value: 'high', label: 'High (20%+) — willing to hold high-beta leaders', labelAr: 'مرتفع (أكثر من 20%) — أتحمل التقلب مقابل عائد أعلى' },
    ],
  },
  {
    id: 'valuation',
    q: 'How do you prefer to evaluate stocks?',
    qAr: 'كيف تفضّل تقييم الأسهم؟',
    options: [
      { value: 'value', label: 'Low valuation multiples (P/E, P/B discount)', labelAr: 'مضاعفات تقييم منخفضة (مكرر ربحية منخفض)' },
      { value: 'quality', label: 'High ROE & durable margins', labelAr: 'عائد مرتفع على حقوق الملكية وهوامش متينة' },
      { value: 'momentum', label: 'Strong revenue growth & positive trend', labelAr: 'نمو إيرادات قوي واتجاه فني صاعد' },
    ],
  },
]

function buildStrategy(answers: Record<string, string>) {
  const weights = {
    value: answers.valuation === 'value' ? 35 : 20,
    quality: answers.valuation === 'quality' || answers.risk === 'low' ? 35 : 25,
    growth: answers.goal === 'growth' || answers.valuation === 'momentum' ? 35 : 15,
    income: answers.goal === 'income' ? 40 : 15,
    fxShield: answers.goal === 'hedge' ? 40 : 15,
  }

  const profile =
    answers.goal === 'income'
      ? {
          name: 'Defensive Income & Quality',
          nameAr: 'الدخل الدفاعي والجودة المالية',
          summary: 'Prioritizes sustainable cash dividends, low leverage, and strong return on equity.',
          summaryAr: 'يركّز على التوزيعات النقدية المستدامة، وانخفاض المديونية، وقوة العائد على حقوق الملكية.',
        }
      : answers.goal === 'hedge'
        ? {
            name: 'FX-Shielded Compounders',
            nameAr: 'النمو المحمي بالتحوط الدولاري',
            summary: 'Targets exporters and hard-currency earners that cushion local exchange-rate swings.',
            summaryAr: 'يستهدف شركات التصدير وذات الإيرادات الدولارية لتخفيف أثر تقلبات سعر الصرف.',
          }
        : {
            name: 'Quality Growth & Momentum',
            nameAr: 'نمو الجودة والزخم الإيجابي',
            summary: 'Balances strong top-line & EPS expansion with reasonable EGX valuation multiples.',
            summaryAr: 'يوازن بين نمو الإيرادات وربحية السهم القوي مع مضاعفات تقييم معقولة في البورصة المصرية.',
          }

  const criteria = [
    { id: 'pe', pillar: 'Valuation', label: weights.value >= 30 ? 'P/E ≤ 10x' : 'P/E ≤ 22x', labelAr: weights.value >= 30 ? 'مكرر ربحية ≤ 10x' : 'مكرر ربحية ≤ 22x' },
    { id: 'roe', pillar: 'Quality', label: 'ROE ≥ 22%', labelAr: 'العائد على حقوق الملكية ≥ 22%' },
    { id: 'debt', pillar: 'Balance Sheet', label: answers.risk === 'low' ? 'Debt / Equity ≤ 0.5x' : 'Debt / Equity ≤ 0.9x', labelAr: answers.risk === 'low' ? 'الدين / الملكية ≤ 0.5x' : 'الدين / الملكية ≤ 0.9x' },
    { id: 'div', pillar: 'Income', label: answers.goal === 'income' ? 'Dividend Yield ≥ 4%' : 'Dividend Yield ≥ 0.5%', labelAr: answers.goal === 'income' ? 'عائد التوزيعات ≥ 4%' : 'عائد التوزيعات ≥ 0.5%' },
    { id: 'growth', pillar: 'Growth', label: answers.goal === 'growth' ? 'Revenue Growth ≥ 20%' : 'Positive earnings trend', labelAr: answers.goal === 'growth' ? 'نمو الإيرادات ≥ 20%' : 'اتجاه أرباح إيجابي' },
    { id: 'fx', pillar: 'Macro Shield', label: answers.goal === 'hedge' ? 'USD revenue / pricing power' : 'Balanced EGX liquidity', labelAr: answers.goal === 'hedge' ? 'إيرادات دولارية / مرونة تسعير' : 'سيولة متوازنة في السوق' },
  ]

  const ranked = COMPANIES.map((c) => {
    let score = 50
    if (c.pe <= 10) score += weights.value * 0.6
    if (c.roe >= 24) score += weights.quality * 0.6
    if (c.revenueGrowth >= 20) score += weights.growth * 0.5
    if (c.dividend >= 3) score += weights.income * 0.6
    if (isUsdHedge(c.ticker)) score += weights.fxShield * 0.7
    if (c.debtEquity <= 0.5) score += 8
    return { company: c, score: Math.min(99, Math.round(score)) }
  }).sort((a, b) => b.score - a.score)

  return { ...profile, weights, criteria, ranked }
}

export function StrategyPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const [answers, setAnswers] = useState<Record<string, string>>(() => getStrategyAnswers())
  const [step, setStep] = useState<number>(() => Object.keys(getStrategyAnswers()).length)

  const complete = step >= QUESTIONS.length
  const strategy = useMemo(() => (complete ? buildStrategy(answers) : null), [complete, answers])

  if (!complete) {
    const q = QUESTIONS[step]
    return (
      <>
        <PageHeader
          eyebrow={`${tr('PROFILE', 'الملف')} · 0${step + 1}/0${QUESTIONS.length}`}
          title={tr('Build your investor strategy', 'ابنِ استراتيجيتك')}
          description={tr(
            'A guided profile translates your actual answers into transparent screening criteria.',
            'ملف موجّه يحوّل إجاباتك إلى معايير شفافة — الاستراتيجية الناتجة تعتمد على إجاباتك الفعلية.'
          )}
        />
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 h-1 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
            />
          </div>
          <h2 className="mb-5 text-xl font-semibold">{isAr ? q.qAr : q.q}</h2>
          <div className="grid gap-3">
            {q.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  const next = { ...answers, [q.id]: opt.value }
                  setAnswers(next)
                  const nextStep = step + 1
                  setStep(nextStep)
                  if (nextStep >= QUESTIONS.length) saveStrategyAnswers(next)
                }}
                className="group flex items-center justify-between rounded-lg border border-border bg-card p-5 text-start transition-colors hover:border-primary"
              >
                <span>{isAr ? opt.labelAr : opt.label}</span>
                <ChevronRight className="size-4 text-muted-foreground group-hover:text-primary rtl:rotate-180" />
              </button>
            ))}
          </div>
          {step > 0 && (
            <Button variant="ghost" size="sm" className="mt-4" onClick={() => setStep(step - 1)}>
              {tr('Back', 'السؤال السابق')}
            </Button>
          )}
        </div>
      </>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={tr('PROFILE COMPLETE', 'اكتمل الملف')}
        title={isAr ? strategy!.nameAr : strategy!.name}
        description={isAr ? strategy!.summaryAr : strategy!.summary}
        action={
          <Button
            variant="outline"
            onClick={() => {
              setAnswers({})
              setStep(0)
              saveStrategyAnswers({})
            }}
          >
            <RotateCcw className="size-4" />
            {tr('Retake', 'إعادة الإجابة')}
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard title={tr('Generated strategy', 'الاستراتيجية المولدة')}>
          <div className="p-5">
            <CheckCircle2 className="mb-5 size-8 text-positive" />
            <div className="text-xl font-semibold">
              {isAr ? strategy!.nameAr : strategy!.name}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {isAr ? strategy!.summaryAr : strategy!.summary}
            </p>
            <div className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
              {Object.entries(strategy!.weights)
                .sort((a, b) => b[1] - a[1])
                .map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="capitalize">{k}</span>
                    <span className="font-mono font-semibold text-foreground">{v}%</span>
                  </div>
                ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title={tr('Transparent criteria', 'المعايير الشفافة')}
          subtitle={tr('Generated from your answers', 'مولدة من إجاباتك')}
          className="lg:col-span-2"
        >
          <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-3">
            {strategy!.criteria.map((c) => (
              <div key={c.id} className="bg-card p-4">
                <div className="text-[10px] uppercase text-muted-foreground">{c.pillar}</div>
                <div className="mt-2 text-sm font-medium">{isAr ? c.labelAr : c.label}</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title={tr('Companies matching your current strategy', 'الشركات المطابقة لمعاييرك')}
        subtitle={tr('Criteria alignment — not a buy recommendation', 'توافق المعايير — وليست توصية شراء')}
      >
        <div className="grid gap-3 p-4 md:grid-cols-2 xl:grid-cols-3">
          {strategy!.ranked.slice(0, 6).map(({ company, score }) => (
            <Link
              key={company.ticker}
              to={`/stocks/${company.ticker}`}
              className="lift rounded-md border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-sm font-bold text-primary">{company.ticker}</div>
                  <div className="text-sm font-medium">
                    {isAr ? company.nameAr : company.name}
                  </div>
                </div>
                <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-xs font-bold text-primary">
                  {score}%
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span dir="ltr" className="font-mono">
                  {company.price.toFixed(2)} EGP · P/E {company.pe}x
                </span>
                <ChangeBadge value={company.change} />
              </div>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}
