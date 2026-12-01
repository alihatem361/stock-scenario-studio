import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bot, Landmark, Shield, Sparkles, TrendingUp, Wallet, X } from 'lucide-react'
import { Header } from '@/components/layout/Shell'
import { fmt, getCompanyIntel } from '@/data/company-intel'
import { getMacroProfile } from '@/data/macro-profile'
import { getCompany } from '@/data/market'
import { useThemeLang } from '@/lib/theme-lang'

export function CalmPage() {
  const { tr, lang } = useThemeLang()
  const navigate = useNavigate()
  const [inspectTicker, setInspectTicker] = useState<string | null>(null)
  const [askOpen, setAskOpen] = useState(false)

  const nameOf = (ticker: string) => {
    const c = getCompany(ticker)
    return c ? (lang === 'ar' ? c.nameAr : c.name) : ticker
  }

  const opportunities = [
    {
      key: 'ORAS',
      icon: Shield,
      title: tr('Inflation shield', 'درع الدولار والتضخم'),
      line: tr('USD reporting and international backlog protect your cash value.', 'التقارير الدولارية وحجم الأعمال الدولي تحمي قيمتك النقدية.'),
    },
    {
      key: 'EFIH',
      icon: Wallet,
      title: tr('Passive income', 'توزيعات الأرباح'),
      line: tr(
        'Expected cash yield that beats traditional savings.',
        'عائد نقدي متوقع يتفوق على أوعية الادخار التقليدية.'
      ),
    },
    {
      key: 'COMI',
      icon: Landmark,
      title: tr('Liquidity safety', 'أمان السيولة'),
      line: tr(
        'Where the large institutional liquidity is heading quietly today.',
        'أين تتجه السيولة المؤسسية الكبرى اليوم بهدوء.'
      ),
    },
  ]

  const highlights = [
    {
      icon: TrendingUp,
      t: tr('Opportunity and growth', 'فرصة ونمو'),
      b: tr(
        'EGX30 holds steady, backed by institutional buying in banks and exports.',
        'مؤشر EGX30 يتماسك بدعم مشتريات مؤسسية في قطاعي البنوك والصادرات.'
      ),
    },
    {
      icon: Shield,
      t: tr('Hedge and safety', 'تحوط وأمان'),
      b: tr(
        'Your watched companies deliver cash growth covering inflation by 118%.',
        'شركاتك المتابعة تحقق نمواً نقدياً يغطي مستويات التضخم بنسبة 118%.'
      ),
    },
    {
      icon: Sparkles,
      t: tr('Positive disclosure', 'إفصاح إيجابي'),
      b: tr(
        'Commercial International Bank (CIB) announces net profit growth and strong returns.',
        'البنك التجاري الدولي (CIB) يعلن نمواً في صافي الأرباح وعوائد قوية.'
      ),
    },
  ]

  const inspectedIntel = inspectTicker ? getCompanyIntel(inspectTicker) : undefined
  const inspectedFv = inspectTicker ? getMacroProfile(inspectTicker)?.fairValue : undefined
  const latestInc = inspectedIntel?.annual.income[0]

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-5 pb-28 pt-10 md:pt-16">
        <section className="relative overflow-hidden rounded-3xl border border-primary/25 bg-card/70 p-6 shadow-2xl backdrop-blur-md md:p-10">
          <div className="pointer-events-none absolute -top-24 start-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <h1 className="relative text-2xl font-semibold leading-snug md:text-4xl">
            {tr(
              'Good morning, here is the pulse of your investments in the Egyptian market today',
              'صباح الخير، إليك نبض استثماراتك في البورصة المصرية اليوم'
            )}
          </h1>

          <ul className="relative mt-8 grid gap-4 md:grid-cols-3">
            {highlights.map((h) => {
              const Icon = h.icon
              return (
                <li
                  key={h.t}
                  className="rounded-2xl border border-border bg-background/50 p-5"
                >
                  <Icon className="mb-3 size-5 text-primary" />
                  <div className="mb-1 text-sm font-semibold text-primary">{h.t}</div>
                  <p className="text-sm leading-7 text-foreground/90">{h.b}</p>
                </li>
              )
            })}
          </ul>

          <div className="relative mt-8 flex flex-col gap-3 md:flex-row">
            <button
              type="button"
              onClick={() =>
                document.getElementById('calm-radar')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="agent-gradient rounded-xl px-6 py-3.5 text-center text-base font-semibold shadow-lg md:flex-1"
            >
              {tr("Explore today's top 3 opportunities", 'استكشف أهم 3 فرص اليوم')}
            </button>
            <button
              type="button"
              onClick={() =>
                navigate(
                  `/ai?prompt=${encodeURIComponent(
                    tr(
                      "What is today's session impact on my money?",
                      'ما أثر جلسة اليوم على أموالي؟'
                    )
                  )}`
                )
              }
              className="rounded-xl border border-primary/40 px-6 py-3.5 text-center text-base font-medium text-primary hover:bg-primary/10 md:flex-1"
            >
              {tr(
                "Ask the agent: what is today's session impact on my money?",
                'اسأل الوكيل: ما أثر جلسة اليوم على أموالي؟'
              )}
            </button>
          </div>
        </section>

        <section id="calm-radar" className="mt-10 grid gap-5 md:grid-cols-3">
          {opportunities.map((item) => {
            const Icon = item.icon
            const c = getCompany(item.key)
            return (
              <article
                key={item.key}
                className="flex flex-col rounded-2xl border border-border bg-card p-6"
              >
                <Icon className="mb-4 size-5 text-primary" />
                <h2 className="text-sm font-semibold text-muted-foreground">{item.title}</h2>
                <div className="mt-2 text-lg font-semibold">{nameOf(item.key)}</div>
                <div dir="ltr" className="mt-1 font-mono text-sm text-muted-foreground">
                  {item.key} · {c ? c.price.toFixed(2) : '—'} EGP
                </div>
                <p className="mt-4 flex-1 text-sm leading-7">{item.line}</p>
                <button
                  type="button"
                  onClick={() => setInspectTicker(item.key)}
                  className="mt-5 rounded-lg bg-secondary px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground"
                >
                  {tr(
                    'View financial statements and fair value range',
                    'عرض القوائم المالية ونطاق القيمة العادلة'
                  )}
                </button>
              </article>
            )
          })}
        </section>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          <Link to="/dashboard" className="underline">
            {tr('Open the full market board', 'افتح لوحة السوق الكاملة')}
          </Link>
        </p>
      </main>

      <button
        type="button"
        onClick={() => setAskOpen(true)}
        aria-label={tr(
          'Your agent at your service · tap to ask',
          'وكيلك في خدمتك · اضغط لسؤال مباشر'
        )}
        className="agent-gradient fixed bottom-4 end-4 z-40 flex size-12 items-center justify-center gap-2 rounded-full text-sm font-semibold shadow-2xl ring-4 ring-primary/20 sm:size-auto sm:px-5 sm:py-3"
      >
        <Bot className="size-4" />
        <span className="hidden sm:inline">
          {tr('Your agent at your service · tap to ask', 'وكيلك في خدمتك · اضغط لسؤال مباشر')}
        </span>
      </button>

      {askOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4"
          onClick={() => setAskOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  {tr('Your agent at your service', 'وكيلك في خدمتك')}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {tr('Pick a question or write your own.', 'اختر سؤالاً جاهزاً أو اكتب سؤالك.')}
                </p>
              </div>
              <button type="button" onClick={() => setAskOpen(false)}>
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              {[
                tr(
                  'Summarize the most important events in 3 lines',
                  'لخص لي أهم ما حدث في 3 سطور'
                ),
                tr('Are my stocks safe today?', 'هل أسهمي في أمان اليوم؟'),
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => navigate(`/ai?prompt=${encodeURIComponent(prompt)}`)}
                  className="rounded-xl border border-border px-4 py-3 text-start text-sm hover:border-primary/50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {inspectTicker && inspectedIntel && latestInc && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4"
          onClick={() => setInspectTicker(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold">{nameOf(inspectTicker)}</h2>
                <p className="text-sm text-muted-foreground">
                  {tr(
                    'Financial statements and fair value range',
                    'القوائم المالية ونطاق القيمة العادلة'
                  )}
                </p>
              </div>
              <button type="button" onClick={() => setInspectTicker(null)}>
                <X className="size-4" />
              </button>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {[
                [tr('Revenue (M EGP)', 'الإيرادات (مليون جنيه)'), fmt.money(latestInc.revenue)],
                [tr('Net income (M EGP)', 'صافي الربح (مليون جنيه)'), fmt.money(latestInc.netIncome)],
                [tr('P/E', 'مكرر الربحية'), `${inspectedIntel.company.pe}x`],
                [tr('Debt / equity', 'الدين / حقوق الملكية'), `${inspectedIntel.company.debtEquity}x`],
                [tr('Dividend yield', 'عائد التوزيعات'), `${inspectedIntel.company.dividend}%`],
                [
                  tr('Fair value (min / consensus / max)', 'القيمة العادلة (أدنى / مرجحة / أعلى)'),
                  inspectedFv
                    ? `${inspectedFv.min} / ${inspectedFv.consensus} / ${inspectedFv.max}`
                    : '—',
                ],
              ].map(([label, val]) => (
                <div key={label} className="rounded-xl border border-border p-3">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd dir="ltr" className="mt-1 text-start font-mono text-base">
                    {val}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              to={`/stocks/${inspectTicker}`}
              className="mt-5 inline-block text-sm text-primary underline"
            >
              {tr('Open the full company page', 'افتح صفحة الشركة كاملة')}
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
