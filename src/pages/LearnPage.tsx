import { useState } from 'react'
import { Check } from 'lucide-react'
import { PageHeader, SectionCard } from '@/components/ui/Primitives'
import { COMPANIES } from '@/data/market'
import { getTechnicals } from '@/data/technicals'
import { useThemeLang } from '@/lib/theme-lang'

const LESSONS = [
  {
    k: 'P/E',
    name: 'Price to earnings',
    ar: 'مكرر الربحية',
    desc: 'How much investors pay for each unit of earnings.',
    descAr: 'كم يدفع المستثمرون مقابل كل وحدة من الأرباح.',
    metric: 'pe' as const,
    suffix: 'x',
    lowerBetter: true,
  },
  {
    k: 'ROE',
    name: 'Return on equity',
    ar: 'العائد على حقوق الملكية',
    desc: 'How efficiently a company uses shareholder capital.',
    descAr: 'مدى كفاءة الشركة في استخدام أموال المساهمين.',
    metric: 'roe' as const,
    suffix: '%',
    lowerBetter: false,
  },
  {
    k: 'EPS',
    name: 'Earnings per share growth',
    ar: 'نمو ربحية السهم',
    desc: 'How fast profit attributable to each share is changing.',
    descAr: 'سرعة تغير الربح المنسوب لكل سهم.',
    metric: 'epsGrowth' as const,
    suffix: '%',
    lowerBetter: false,
  },
  {
    k: 'RSI',
    name: 'Relative strength index',
    ar: 'مؤشر القوة النسبية',
    desc: 'A momentum measure from 0 to 100.',
    descAr: 'مقياس للزخم من 0 إلى 100.',
    metric: 'rsi' as const,
    suffix: '',
    lowerBetter: false,
  },
  {
    k: 'MACD',
    name: 'Moving average convergence',
    ar: 'تقارب المتوسطات',
    desc: 'A trend and momentum relationship between two moving averages.',
    descAr: 'علاقة اتجاه وزخم بين متوسطين متحركين.',
    metric: 'macd' as const,
    suffix: '',
    lowerBetter: false,
  },
  {
    k: 'D/E',
    name: 'Debt to equity',
    ar: 'الدين إلى حقوق الملكية',
    desc: 'Financial leverage relative to equity.',
    descAr: 'الرفع المالي مقارنة بحقوق الملكية.',
    metric: 'debtEquity' as const,
    suffix: '',
    lowerBetter: true,
  },
]

function getMetricValue(ticker: string, metric: (typeof LESSONS)[number]['metric']): number {
  const c = COMPANIES.find((x) => x.ticker === ticker)!
  if (metric === 'macd') return getTechnicals(ticker)?.macd ?? 0
  return c[metric]
}

export function LearnPage() {
  const { lang, tr } = useThemeLang()
  const [active, setActive] = useState(LESSONS[0])
  const [selectedAnswer, setSelectedAnswer] = useState<string | undefined>()

  const ranked = COMPANIES.map((c) => ({ c, v: getMetricValue(c.ticker, active.metric) })).sort(
    (a, b) => a.v - b.v
  )
  const lowest = ranked[0]
  const highest = ranked[ranked.length - 1]
  const median = ranked[Math.floor(ranked.length / 2)].v

  const correctAnswer = tr('Lower price relative to earnings', 'سعر أقل مقارنة بالأرباح')
  const quizOptions = [
    correctAnswer,
    tr('Guaranteed future growth', 'نمو مستقبلي مضمون'),
    tr('Higher dividend payout', 'توزيعات أرباح أعلى'),
  ]

  return (
    <>
      <PageHeader
        eyebrow={tr('LEARN BY DOING', 'تعلّم بالتطبيق')}
        title={tr('Understand the number before the decision', 'افهم الرقم قبل القرار')}
        description={tr(
          'Short, interactive lessons grounded in the same illustrative sample dataset you see across Stockscene.',
          'دروس قصيرة تفاعلية مبنية على نفس البيانات التوضيحية المستخدمة في المنصة.'
        )}
      />

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <SectionCard title={tr('Learning path', 'مسار التعلم')}>
          <div className="divide-y divide-border">
            {LESSONS.map((lesson) => (
              <button
                key={lesson.k}
                type="button"
                onClick={() => {
                  setActive(lesson)
                  setSelectedAnswer(undefined)
                }}
                className={`flex w-full items-center gap-3 p-4 text-start transition-colors ${
                  active.k === lesson.k ? 'bg-primary/10 text-primary' : 'hover:bg-secondary'
                }`}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border font-mono text-xs">
                  {lesson.k}
                </span>
                <span>
                  <b className="block text-sm">{lang === 'ar' ? lesson.ar : lesson.name}</b>
                  <small className="text-muted-foreground">
                    {tr('5 min lesson', 'درس 5 دقائق')}
                  </small>
                </span>
              </button>
            ))}
          </div>
        </SectionCard>

        <div className="space-y-4">
          <SectionCard title={lang === 'ar' ? active.ar : active.name} subtitle={active.k}>
            <div className="p-6">
              <p className="max-w-xl text-lg leading-8">
                {lang === 'ar' ? active.descAr : active.desc}
              </p>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {[lowest, highest].map(({ c, v }) => (
                  <div
                    key={c.ticker}
                    className="rounded-md border border-border bg-secondary/40 p-5"
                  >
                    <div className="text-xs text-muted-foreground">
                      {lang === 'ar' ? c.nameAr : c.name} ·{' '}
                      <span className="font-mono">{c.ticker}</span>
                    </div>
                    <div
                      dir="ltr"
                      className={`mt-2 font-mono text-3xl ${
                        (v < median) === active.lowerBetter ? 'text-primary' : ''
                      }`}
                    >
                      {v}
                      {active.suffix}
                    </div>
                    <div className="mt-2 text-xs">
                      {v < median
                        ? tr('Below sample universe median', 'أقل من وسيط النطاق التوضيحي')
                        : tr('Above sample universe median', 'أعلى من وسيط النطاق التوضيحي')}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-muted-foreground">
                {tr(
                  'Median across the 13 selected EGX companies',
                  'الوسيط في القائمة المختارة المكوّنة من 13 شركة'
                )}
                :{' '}
                <span className="font-mono" dir="ltr">
                  {Math.round(median * 100) / 100}
                  {active.suffix}
                </span>{' '}
                ·{' '}
                {tr(
                  'Source: Stockscene illustrative sample dataset',
                  'المصدر: بيانات Stockscene التوضيحية'
                )}
              </p>
            </div>
          </SectionCard>

          <SectionCard title={tr('Quick check', 'اختبار سريع')}>
            <div className="p-5">
              <p className="mb-4">
                {tr(
                  'What does a lower P/E generally indicate?',
                  'ماذا يشير إليه مكرر الربحية المنخفض عمومًا؟'
                )}
              </p>
              <div className="grid gap-2">
                {quizOptions.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedAnswer(opt)}
                    className={`rounded-md border p-3 text-start text-sm transition-colors ${
                      selectedAnswer === opt
                        ? idx === 0
                          ? 'border-positive bg-positive/10'
                          : 'border-negative bg-negative/10'
                        : 'border-border hover:bg-secondary'
                    }`}
                  >
                    {selectedAnswer === opt && idx === 0 && (
                      <Check className="me-2 inline size-4 text-positive" />
                    )}
                    {opt}
                  </button>
                ))}
              </div>
              {selectedAnswer && (
                <p className="mt-4 text-xs text-muted-foreground">
                  {selectedAnswer === correctAnswer
                    ? tr(
                        'Correct. It may indicate a lower valuation, but context and earnings quality still matter.',
                        'صحيح. قد يشير إلى تقييم أقل، لكن السياق وجودة الأرباح يظلان مهمين.'
                      )
                    : tr(
                        'Not quite. No single metric guarantees an outcome.',
                        'ليس تمامًا. لا يوجد مؤشر واحد يضمن نتيجة.'
                      )}
                </p>
              )}
            </div>
          </SectionCard>
        </div>
      </div>
    </>
  )
}
