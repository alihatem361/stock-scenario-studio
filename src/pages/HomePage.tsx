import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart3,
  BellRing,
  Bot,
  Check,
  ChevronRight,
  EllipsisVertical,
  Phone,
  Scale,
  ShieldCheck,
  Sunrise,
  Video,
  Zap,
} from 'lucide-react'
import { Footer, Header, TICKER_AS_OF, TICKER_ITEMS } from '@/components/layout/Shell'
import { ChangeBadge } from '@/components/ui/Primitives'
import { simulateStockImpacts } from '@/data/macro-simulator'
import { useThemeLang } from '@/lib/theme-lang'

const WHATSAPP_SCENARIOS = [
  {
    id: 'briefing',
    tab: ['Morning briefing (8:45 AM)', 'الإحاطة الصباحية (8:45 ص)'] as const,
    time: '8:45',
    ar: `صباح الخير أستاذ عصام

ملخص جلسة اليوم قبل افتتاح البورصة المصرية (EGX):

• البنك التجاري الدولي (COMI): نتائج أعمال Q3 أظهرت نمو الأرباح 42% بدعم هوامش الفائدة.
• أوراسكوم كونستراكشون (ORAS): إضافة عقود جديدة بمراكز البيانات والطاقة بقيمة 580 مليون دولار.
• مؤشر EGX 30: يقترب من مستوى مقاومة 31,500 نقطة.

مستعد للجلسة؟ اضغط على أي سهم لتحليله بالتفصيل.`,
    en: `Good morning Mr. Essam

Today's session summary before the EGX opens:

• Commercial International Bank (COMI): Q3 results showed profit growth of 42%, supported by interest margins.
• Orascom Construction (ORAS): added USD 580 million in US data center and renewable contracts.
• EGX 30 index: approaching the 31,500 point resistance level.

Ready for the session? Tap any stock to analyse it in detail.`,
  },
  {
    id: 'alert',
    tab: ['Urgent disclosure alert', 'تنبيه عاجل بإفصاح'] as const,
    time: '10:12',
    ar: `تنبيه عاجل – إفصاح جديد لسهم في قائمة متابعتك:

طلعت مصطفى (TMGH) أعلنت منذ 8 دقائق عن تحقيق مبيعات تعاقدية غير مسبوقة لمشروع بنان في السعودية بلغت 53 مليار جنيه.

الأثر التقديري: إيجابي جداً على التدفقات النقدية وهوامش الأرباح لعام 2025.

هل تريد حساب أثر ذلك على سعره العادل؟`,
    en: `Urgent alert – new disclosure for a stock on your watchlist:

Talaat Moustafa (TMGH) announced 8 minutes ago unprecedented contracted sales for the Banan project in Saudi Arabia of EGP 53 billion.

Estimated impact: very positive for cash flows and profit margins in 2025.

Would you like to calculate the effect on its fair value?`,
  },
  {
    id: 'health',
    tab: ['Portfolio health check', 'فحص صحة المحفظة'] as const,
    time: '14:40',
    ar: `فحص دوري لمحفظتك الاستثمارية:

• إجمالي العائد المحقق: +16.4%
• نسبة التحوط الدولاري: 62% (ممتاز ضد تقلبات الصرف)
• تنبيه تركز: قطاع البتروكيماويات يمثل 48% من محفظتك، يُفضل إعادة توزيع جزء من السيولة نحو أسهم قطاع الصناعة أو التكنولوجيا المالية.`,
    en: `Periodic check of your investment portfolio:

• Total realised return: +16.4%
• Dollar hedge ratio: 62% (excellent against exchange-rate swings)
• Concentration alert: the petrochemicals sector is 48% of your portfolio; consider moving part of the cash toward industrial or fintech stocks.`,
  },
]

function TickerMarquee() {
  const { lang, tr } = useThemeLang()
  return (
    <section
      className="border-y border-border bg-card"
      aria-label={tr('Live market readings', 'قراءات لحظية للسوق')}
    >
      <div className="mx-auto flex max-w-[1500px] items-center gap-6 px-5 py-3 md:px-10">
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {tr('Live readings', 'قراءات لحظية')} · {tr('as of', 'بتاريخ')}{' '}
          <span dir="ltr">{TICKER_AS_OF}</span> · {tr('live', 'لحظية')}
        </span>
        <div className="min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
          <div className="animate-ticker items-center gap-6">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className={`flex shrink-0 items-center gap-6 pe-6 ${dup === 1 ? 'ticker-dup' : ''}`}
              >
                {TICKER_ITEMS.map((item) => {
                  const content = (
                    <span className="flex shrink-0 items-baseline gap-2 whitespace-nowrap text-xs">
                      <span className="text-muted-foreground">
                        {lang === 'ar' ? item.labelAr : item.label}
                      </span>
                      <span
                        dir="ltr"
                        className="font-mono font-semibold tracking-tight text-foreground"
                      >
                        {item.value}
                        {item.unit ? ` ${item.unit}` : ''}
                      </span>
                      {item.change !== undefined && <ChangeBadge value={item.change} />}
                    </span>
                  )
                  return item.ticker ? (
                    <Link
                      key={item.key}
                      to={`/stocks/${item.ticker}`}
                      className="rounded px-1 hover:bg-accent"
                    >
                      {content}
                    </Link>
                  ) : (
                    <span key={item.key}>{content}</span>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function QuickScenarioWidget() {
  const { lang, tr } = useThemeLang()
  const [usdMove, setUsdMove] = useState<number>(10)

  const results = useMemo(() => simulateStockImpacts({ rate: 0, oil: 0, usd: usdMove }), [usdMove])
  const winners = results.slice(0, 3)
  const losers = results.slice(-3).reverse()

  const renderRow = (item: (typeof results)[number]) => (
    <Link
      key={item.company.ticker}
      to={`/stocks/${item.company.ticker}`}
      className="flex items-center justify-between gap-3 rounded-md border border-border bg-background/60 px-3 py-2 transition-colors hover:bg-accent"
    >
      <span className="min-w-0 truncate text-sm">
        {lang === 'ar' ? item.company.nameAr : item.company.name}{' '}
        <span className="font-mono text-xs text-muted-foreground">{item.company.ticker}</span>
      </span>
      <span
        dir="ltr"
        className={`font-mono text-sm font-semibold ${
          item.impact >= 0 ? 'text-positive' : 'text-negative'
        }`}
      >
        {item.impact > 0 ? '+' : ''}
        {item.impact}%
      </span>
    </Link>
  )

  return (
    <section className="mx-auto max-w-[1500px] px-5 py-16 md:px-10">
      <div className="rounded-xl border border-border bg-card p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">
              {tr('Try a scenario', 'جرّب سيناريو اقتصادي')}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {tr(
                "Indicative estimate from Stockscene's sensitivity model, not a forecast.",
                'تقدير استرشادي من نموذج الحساسية في Stockscene، وليس توقعًا.'
              )}
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-border p-1" role="group">
            {[10, -10].map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={usdMove === v}
                onClick={() => setUsdMove(v)}
                className={`rounded-md px-4 py-2 text-sm transition-colors ${
                  usdMove === v
                    ? 'agent-gradient font-semibold text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {v > 0
                  ? tr('If USD moves +10%', 'إذا تحرك سعر الدولار +10%')
                  : tr('If USD moves -10%', 'إذا تحرك سعر الدولار -10%')}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-positive">
              {tr('Top 3 most helped', 'أكثر 3 أسهم مستفيدة')}
            </div>
            <div className="space-y-2">{winners.map(renderRow)}</div>
          </div>
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-negative">
              {tr('Top 3 most exposed', 'أكثر 3 أسهم معرضة للمخاطر')}
            </div>
            <div className="space-y-2">{losers.map(renderRow)}</div>
          </div>
        </div>

        <Link
          to="/simulator"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-85"
        >
          {tr('Open the full scenario simulator', 'افتح محاكي السيناريوهات الكامل')}
          <ChevronRight className="size-4 rtl:rotate-180" />
        </Link>
      </div>
    </section>
  )
}

function WhatsAppSimulator() {
  const { tr, lang } = useThemeLang()
  const [activeIdx, setActiveIdx] = useState(0)
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    setTyping(true)
    const id = window.setTimeout(() => setTyping(false), 700)
    return () => window.clearTimeout(id)
  }, [activeIdx])

  const current = WHATSAPP_SCENARIOS[activeIdx]

  return (
    <section
      className="mx-auto max-w-[1500px] px-5 pb-16 md:px-10"
      aria-label={tr('WhatsApp agent simulator', 'محاكاة وكيل واتساب')}
    >
      <div className="mb-6">
        <span className="inline-block rounded border border-warning/40 bg-warning/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-warning">
          {tr('Simulation', 'محاكاة')}
        </span>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
          {tr('Your agent on WhatsApp, before every session', 'وكيلك على واتساب قبل كل جلسة')}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {tr(
            'Scripted examples of how proactive messages could look. Figures are illustrative samples.',
            'أمثلة مكتوبة مسبقاً لشكل الرسائل الاستباقية. الأرقام توضيحية.'
          )}
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[360px_1fr]">
        <div
          className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[2.2rem] border-[6px] border-foreground/80 bg-[#0B141B] p-0 shadow-xl"
          dir="rtl"
        >
          <div className="mx-auto mt-1 h-5 w-24 rounded-b-2xl bg-foreground/80" aria-hidden="true" />
          <div
            className="flex items-center justify-between px-5 py-1 text-[10px] text-white/60"
            dir="ltr"
          >
            <span>{current.time}</span>
            <span>5G ▮▮▮</span>
          </div>
          <div className="flex items-center gap-2 bg-[#1F2C34] px-3 py-2 text-white">
            <div className="relative grid size-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              S
              <span className="absolute bottom-0 end-0 size-2.5 rounded-full border border-[#1F2C34] bg-[#25D366]" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="line-clamp-2 text-sm font-semibold">
                {tr(
                  'Stockscene Agent · Egyptian Exchange',
                  'وكيل Stockscene الذكي – البورصة المصرية'
                )}
              </div>
              <div className="truncate text-[11px] text-white/60">
                {tr(
                  'Online · watching the market and your portfolio 24/7',
                  'متصل الآن · يراقب السوق ومحفظتك 24/7'
                )}
              </div>
            </div>
            <Video className="size-4 text-white/70" />
            <Phone className="size-4 text-white/70" />
            <EllipsisVertical className="size-4 text-white/70" />
          </div>

          <div
            className="flex min-h-[340px] flex-col justify-end gap-2 p-3"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            aria-live="polite"
          >
            {typing ? (
              <div
                className="w-16 rounded-xl rounded-ss-sm bg-[#202C33] px-3 py-2 text-white/70"
                aria-label={tr('typing', 'يكتب')}
              >
                ● ● ●
              </div>
            ) : (
              <div className="animate-slide-up max-w-[92%] whitespace-pre-line rounded-xl rounded-ss-sm bg-[#202C33] px-3 py-2 text-[13px] leading-6 text-white/95">
                {lang === 'ar' ? current.ar : current.en}
                <div className="mt-1 text-end text-[10px] text-white/50" dir="ltr">
                  {current.time}
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2" role="tablist">
            {WHATSAPP_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  idx === activeIdx
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {tr(item.tab[0], item.tab[1])}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-border bg-card p-5">
            <p className="text-sm font-medium">
              {tr(
                'Get this agent on your own WhatsApp number before every trading session.',
                'احصل على هذا الوكيل الاستثماري على رقم واتساب الخاص بك مباشرة قبل كل جلسة تداول.'
              )}
            </p>
            <Link
              to="/dashboard"
              className="mt-3 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              {tr(
                'Subscribe and link your WhatsApp number – free 14-day trial',
                'اشترك الآن واربط رقمك بواتساب – تجربة مجانية 14 يوماً'
              )}
            </Link>
            <p className="mt-2 text-[11px] text-muted-foreground">
              {tr(
                'Preview: WhatsApp delivery is coming soon and not live yet.',
                'معاينة: التسليم عبر واتساب قريباً وغير مفعّل بعد.'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  const { tr } = useThemeLang()

  const features = [
    {
      icon: Sunrise,
      title: tr('Executive Morning Briefing', 'الإحاطة الصباحية التنفيذية'),
      body: tr(
        'A two-minute briefing before the session opens: overnight disclosures and global market moves. Audio briefing is a simulation for now.',
        'إحاطة في دقيقتين قبل افتتاح الجلسة تشمل إفصاحات الليل وحركة الأسواق العالمية. الإحاطة الصوتية محاكاة حاليًا.'
      ),
    },
    {
      icon: Scale,
      title: tr('FX & Debt Sensitivity Radar', 'رادار التحوط من العملة والديون'),
      body: tr(
        'EGX stocks classified at a glance: dollar-revenue exporters that help protect against inflation versus companies carrying a heavy interest burden.',
        'تصنيف أسهم البورصة المصرية بنظرة واحدة: شركات ذات إيراد دولاري تصديري تحميك من التضخم، مقابل شركات تعاني من عبء الفائدة المصرفية.'
      ),
    },
    {
      icon: BellRing,
      title: tr('Proactive Event Alerts', 'تنبيهات استباقية قبل فوات الأوان'),
      body: tr(
        'The agent never sleeps: the moment a split, acquisition or earnings release is disclosed, the alert reaches you instantly with the expected financial impact in clear points. Alert delivery to WhatsApp is a simulation for now.',
        'الوكيل لا ينام؛ بمجرد صدور قرار تجزئة أو استحواذ أو نتائج أعمال يصلك التنبيه فورًا مع بيان الأثر المالي المتوقع بنقاط واضحة. إرسال التنبيهات عبر واتساب محاكاة حاليًا.'
      ),
    },
  ]

  const plans = [
    {
      name: tr('Free Explorer', 'باقة المستكشف'),
      items: [
        tr('General market board', 'متابعة لوحة السوق العامة'),
        tr('5 AI analyses per day', '5 تحليلات ذكية يوميًا'),
        tr('Scenario simulator preview', 'معاينة محاكي السيناريوهات'),
      ],
      featured: false,
    },
    {
      name: tr('Pro Investor', 'باقة المستثمر المحترف'),
      items: [
        tr('Daily briefing on WhatsApp (coming soon)', 'الإحاطة اليومية على واتساب (قريبًا)'),
        tr('Instant proactive alerts (coming soon)', 'تنبيهات استباقية لحظية (قريبًا)'),
        tr('Unlimited AI engine access', 'وصول غير محدود لمحرك الذكاء الاصطناعي'),
        tr('Financial research memos (coming soon)', 'مذكرات الأبحاث المالية (قريبًا)'),
      ],
      featured: true,
    },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />

      <main>
        <section className="relative mx-auto grid max-w-[1500px] items-center gap-10 px-5 pb-16 pt-12 md:px-10 lg:grid-cols-[1fr_1fr] lg:pt-20">
          <div className="market-grid pointer-events-none absolute inset-0 opacity-[0.07] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 border-s-2 border-primary ps-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="text-primary">EGX</span>{' '}
              {tr('Egyptian Stock Exchange', 'البورصة المصرية')}
            </div>

            <h1 className="text-4xl font-semibold leading-[1.15] md:text-6xl">
              {tr(
                'Your Autonomous AI Investment Agent for the Egyptian Stock Exchange',
                'وكيلك الاستثماري الذكي للبورصة المصرية'
              )}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
              {tr(
                "Don't let company disclosures and pound swings surprise you. Get a smart morning briefing before the session opens, proactive alerts on opportunities, and an analysis of how rate and currency moves affect your portfolio.",
                'لا تدع إفصاحات الشركات وتقلبات الجنيه تفاجئك. احصل على إحاطة صباحية ذكية قبل افتتاح الجلسة، تنبيهات استباقية بالفرص، وتحليل لأثر تحركات الفائدة والعملة على محفظتك.'
              )}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/ai"
                className="agent-gradient inline-flex h-12 items-center gap-2 rounded-lg px-6 text-sm font-semibold text-foreground shadow-lg shadow-primary/20 hover:opacity-90"
              >
                <Zap className="size-4" />
                {tr('Start chatting with the agent', 'ابدأ محادثة الوكيل الآن')}
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-6 text-sm font-semibold text-muted-foreground hover:bg-accent"
              >
                <BarChart3 className="size-4" />
                {tr('Explore the EGX 30 board', 'استكشف لوحة بيانات EGX 30')}
              </Link>
            </div>
          </div>

          <div className="relative z-10">
            <div className="glass rounded-2xl p-5 shadow-2xl shadow-primary/5 md:p-6">
              <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-primary">
                <Bot className="size-4" />
                {tr('Agent preview', 'معاينة الوكيل')}
              </div>

              <div className="ms-auto max-w-[92%] rounded-xl rounded-ee-sm bg-accent px-4 py-3 text-sm leading-6">
                {tr(
                  'Orascom Construction (ORAS): is it hedged against a weaker pound and higher rates?',
                  'سهم أوراسكوم كونستراكشون (ORAS).. هل هو متحوط ضد تراجع الجنيه ورفع الفائدة؟'
                )}
              </div>

              <div className="mt-3 max-w-[96%] rounded-xl rounded-es-sm border border-primary/20 bg-primary/5 px-4 py-3 text-sm leading-6">
                {tr(
                  'Yes, strongly. Orascom Construction reports consolidated financials and pays dividends in US dollars, backed by US data center & GCC infrastructure backlog and a net cash balance sheet. Tap for the full profile.',
                  'نعم، بقوة. تقارير أوراسكوم كونستراكشون وتوزيعاتها مقومة بالدولار الأمريكي، بدعم حجم أعمال دولي في مراكز البيانات الأمريكية والخليج ومركز نقدي صافي قوي. اضغط لعرض الملف التعريفي الكامل.'
                )}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-muted-foreground">
                    {tr('Reference figures as of', 'أرقام مرجعية بتاريخ')}{' '}
                    <span dir="ltr">{TICKER_AS_OF}</span>
                  </span>
                  <Link
                    to="/stocks/ORAS"
                    className="font-semibold text-primary hover:underline"
                  >
                    {tr('Full ORAS profile', 'ملف أوراسكوم الكامل')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TickerMarquee />

        <section className="mx-auto max-w-[1500px] px-5 py-16 md:px-10">
          <h2 className="mb-8 text-2xl font-semibold md:text-3xl">
            {tr('Three problems, solved', 'ثلاث مشكلات، حل واحد')}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="lift rounded-xl border border-border bg-card p-6">
                  <Icon className="mb-8 size-7 text-primary" />
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{f.body}</p>
                </div>
              )
            })}
          </div>
        </section>

        <QuickScenarioWidget />

        <WhatsAppSimulator />

        <section className="mx-auto max-w-[1500px] px-5 pb-16 md:px-10">
          <h2 className="mb-2 text-2xl font-semibold md:text-3xl">
            {tr('Clear plans', 'باقات واضحة')}
          </h2>
          <p className="mb-8 text-sm text-muted-foreground">
            {tr(
              'Plan contents are a preview; final limits and prices are not set yet.',
              'محتوى الباقات معاينة؛ الحدود والأسعار النهائية لم تُحدَّد بعد.'
            )}
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`lift rounded-xl border p-6 ${
                  p.featured ? 'border-primary/40 bg-primary/5' : 'border-border bg-card'
                }`}
              >
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <ul className="mt-5 space-y-3 text-sm">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-positive" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
            {tr(
              'Stockscene is a guidance and analysis tool based on official disclosures. It is not individualized investment advice.',
              'Stockscene أداة استرشادية للتحليل تعتمد على الإفصاحات الرسمية، وليست نصيحة استثمارية فردية.'
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
