import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Bot, Send, Sparkles } from 'lucide-react'
import { Button, Input, SectionCard } from '@/components/ui/Primitives'
import {
  DISCLOSURE_CATEGORY_AR,
  fmt,
  getCompanyIntel,
  getDisclosureById,
  getSectorBenchmarks,
} from '@/data/company-intel'
import { COMPANIES } from '@/data/market'
import { getNewsById } from '@/data/news'
import { useThemeLang } from '@/lib/theme-lang'

type EvidenceView =
  | { kind: 'financials'; ticker: string }
  | { kind: 'growth'; ticker: string }
  | { kind: 'dividends'; ticker: string }
  | { kind: 'ownership'; ticker: string }
  | { kind: 'disclosures'; ticker: string }
  | { kind: 'compare'; tickers: [string, string] }

interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
}

function detectTickers(query: string): string[] {
  const upper = query.toUpperCase()
  const found: string[] = []
  for (const c of COMPANIES) {
    if (
      upper.includes(c.ticker) ||
      query.toLowerCase().includes(c.name.toLowerCase().split(' ')[0]) ||
      query.includes(c.nameAr.split(' ')[0])
    ) {
      if (!found.includes(c.ticker)) found.push(c.ticker)
    }
  }
  return found
}

function generateAgentReply(
  query: string,
  tr: <T = string>(en: T, ar: T) => T,
  fallbackTicker: string
): { text: string; view: EvidenceView } {
  const q = query.toLowerCase()
  const has = (...words: string[]) => words.some((w) => q.includes(w))
  const foundTickers = detectTickers(query)
  const ticker = foundTickers[0] ?? fallbackTicker
  const intel = getCompanyIntel(ticker) ?? getCompanyIntel('COMI')!
  const bench = getSectorBenchmarks(intel.company.sector)
  const latestInc = intel.annual.income[0]
  const prevInc = intel.annual.income[1]

  if (has('hedge', 'dollar', 'pound', 'usd', 'تحوط', 'دولار', 'جنيه')) {
    return {
      text: tr(
        `Fact: ORAS (USD reporting & US/GCC backlog), ABUK (USD fertilizer exports), and TMGH (regional USD presales & luxury hospitality) carry the strongest FX-hedge profiles in our 13-stock EGX radar.\n\nAnalysis: Hard-currency revenues expand in EGP terms when the pound weakens, offsetting domestic cost inflation. ORAS trades at ${getCompanyIntel('ORAS')?.company.pe}x P/E and ABUK at ${getCompanyIntel('ABUK')?.company.pe}x P/E.\n\nInterpretation: FX sensitivity classification is descriptive from our structured sample dataset and is not investment advice.`,
        `الواقعة: تتصدر أوراسكوم كونستراكشون (ORAS بتقارير وتوزيعات دولارية)، وأبوقير للأسمدة (ABUK بتدفقات تصديرية دولارية)، وطلعت مصطفى (TMGH بمبيعات إقليمية وفنادق دولارية) رادار التحوط الدولاري.\n\nالتحليل: ترتفع الإيرادات المقومة بالعملة الأجنبية بالجنيه عند تراجع سعر الصرف مما يخفف أثر التضخم المحلي. يتداول ORAS عند مضاعف ${getCompanyIntel('ORAS')?.company.pe}x وABUK عند ${getCompanyIntel('ABUK')?.company.pe}x.\n\nالتفسير: تصنيف حساسية العملة وصفي من البيانات التوضيحية وليس توصية استثمارية.`
      ),
      view: { kind: 'compare', tickers: ['ORAS', 'ABUK'] },
    }
  }

  if (has('compare', 'vs', 'versus', 'مقارنة', 'قارن')) {
    const t1 = foundTickers[0] ?? 'COMI'
    const t2 = foundTickers[1] ?? (t1 === 'COMI' ? 'ORAS' : 'COMI')
    const c1 = getCompanyIntel(t1)!.company
    const c2 = getCompanyIntel(t2)!.company
    return {
      text: tr(
        `Fact: ${c1.ticker} trades at ${c1.price.toFixed(2)} EGP (P/E ${c1.pe}x, ROE ${c1.roe}%, Div ${c1.dividend}%) versus ${c2.ticker} at ${c2.price.toFixed(2)} EGP (P/E ${c2.pe}x, ROE ${c2.roe}%, Div ${c2.dividend}%).\n\nAnalysis: ${c1.pe < c2.pe ? c1.ticker : c2.ticker} carries the lower earnings multiple while ${c1.roe > c2.roe ? c1.ticker : c2.ticker} posts the higher return on equity.\n\nInterpretation: Side-by-side metrics illustrate relative valuation and profitability within the sample dataset, not a buy or sell rating.`,
        `الواقعة: يتداول ${c1.ticker} عند ${c1.price.toFixed(2)} جنيه (مكرر ${c1.pe}x، عائد حقوق ملكية ${c1.roe}%، توزيعات ${c1.dividend}%) مقابل ${c2.ticker} عند ${c2.price.toFixed(2)} جنيه (مكرر ${c2.pe}x، عائد ${c2.roe}%، توزيعات ${c2.dividend}%).\n\nالتحليل: يتمتع ${c1.pe < c2.pe ? c1.ticker : c2.ticker} بمضاعف ربحية أقل بينما يحقق ${c1.roe > c2.roe ? c1.ticker : c2.ticker} عائداً أعلى على حقوق الملكية.\n\nالتفسير: الأرقام المقارنة توضح التقييم النسبي والربحية في البيانات التوضيحية وليست توصية بيع أو شراء.`
      ),
      view: { kind: 'compare', tickers: [t1, t2] },
    }
  }

  if (has('dividend', 'yield', 'payout', 'توزيع', 'عائد')) {
    const latestDiv = intel.dividends[0]
    return {
      text: latestDiv
        ? tr(
            `Fact: ${intel.company.ticker} approved its latest dividend of ${latestDiv.perShare} EGP/share with record date ${latestDiv.recordDate}.\n\nAnalysis: At the current price this represents a trailing yield of ~${intel.company.dividend}% versus the ${intel.company.sector} sector average of ${bench.dividend}%.\n\nInterpretation: Dividend history in this dataset is illustrative and does not predict future distributions.`,
            `الواقعة: اعتمدت ${intel.company.ticker} آخر توزيع بقيمة ${latestDiv.perShare} جنيه للسهم، وتاريخ الاستحقاق ${latestDiv.recordDate}.\n\nالتحليل: عند السعر الحالي يمثل ذلك عائدًا تاريخيًا نحو ${intel.company.dividend}% مقابل متوسط قطاعي ${bench.dividend}%.\n\nالتفسير: سجل التوزيعات هنا توضيحي ولا يتنبأ بتوزيعات مستقبلية.`
          )
        : tr(
            `Fact: no distributions are recorded for ${intel.company.ticker} in the sample dataset.\n\nAnalysis: the dividend criterion cannot be evaluated for this company.\n\nInterpretation: absence of data is shown as unavailable rather than as a zero.`,
            `الواقعة: لا توجد توزيعات مسجلة لـ ${intel.company.ticker} في البيانات التوضيحية.\n\nالتحليل: لا يمكن تقييم معيار التوزيعات لهذه الشركة.\n\nالتفسير: غياب البيانات يُعرض كغير متاح وليس كصفر.`
          ),
      view: { kind: 'dividends', ticker: intel.company.ticker },
    }
  }

  if (has('ownership', 'shareholder', 'float', 'ملكية', 'مساهم')) {
    const top = intel.shareholders[0]
    return {
      text: tr(
        `Fact: the largest disclosed holder of ${intel.company.ticker} is ${top.name} at ${top.pct}%, with a free float of ${intel.ownership.freeFloat}%.\n\nAnalysis: foreign ownership stands at ${intel.ownership.foreign}% and management holds ${intel.ownership.management}%.\n\nInterpretation: ownership concentration affects liquidity and is a structural characteristic, not a valuation signal.`,
        `الواقعة: أكبر مالك معلن في ${intel.company.ticker} هو ${top.name} بنسبة ${top.pct}%، والأسهم الحرة ${intel.ownership.freeFloat}%.\n\nالتحليل: الملكية الأجنبية ${intel.ownership.foreign}% وملكية الإدارة ${intel.ownership.management}%.\n\nالتفسير: تركّز الملكية يؤثر على السيولة وهو خاصية هيكلية وليس إشارة تقييم.`
      ),
      view: { kind: 'ownership', ticker: intel.company.ticker },
    }
  }

  if (has('disclosure', 'filing', 'news', 'إفصاح', 'خبر')) {
    const latest = intel.disclosures[0]
    return {
      text: tr(
        `Fact: the most recent disclosure for ${intel.company.ticker} is a ${latest.category.toLowerCase()} item published ${latest.date}: ${latest.title}.\n\nAnalysis: ${latest.ai.analysis}\n\nInterpretation: ${latest.ai.interpretation}`,
        `الواقعة: أحدث إفصاح لـ ${intel.company.ticker} ضمن تصنيف "${DISCLOSURE_CATEGORY_AR[latest.category]}" نُشر في ${latest.date}: ${latest.titleAr}.\n\nالتحليل: ${latest.aiAr.analysis}\n\nالتفسير: ${latest.aiAr.interpretation}`
      ),
      view: { kind: 'disclosures', ticker: intel.company.ticker },
    }
  }

  if (has('growth', 'revenue', 'trend', 'نمو', 'إيراد')) {
    const yoy = fmt.yoy(latestInc.revenue, prevInc.revenue)
    return {
      text: tr(
        `Fact: ${intel.company.ticker} reported revenue of ${fmt.money(latestInc.revenue)}M EGP in ${latestInc.period} versus ${fmt.money(prevInc.revenue)}M in ${prevInc.period} (${yoy}% change), with net income of ${fmt.money(latestInc.netIncome)}M.\n\nAnalysis: growth of ${intel.company.revenueGrowth}% compares with a sector average of ${bench.revenueGrowth}%.\n\nInterpretation: the trend describes reported history in the sample dataset and is not a forecast.`,
        `الواقعة: سجلت ${intel.company.ticker} إيرادات ${fmt.money(latestInc.revenue)} مليون جنيه في ${latestInc.period} مقابل ${fmt.money(prevInc.revenue)} مليون في ${prevInc.period} (تغير ${yoy}%)، بصافي ربح ${fmt.money(latestInc.netIncome)} مليون.\n\nالتحليل: نمو ${intel.company.revenueGrowth}% مقابل متوسط قطاعي ${bench.revenueGrowth}%.\n\nالتفسير: الاتجاه يصف تاريخًا معلنًا في البيانات التوضيحية وليس توقعًا.`
      ),
      view: { kind: 'growth', ticker: intel.company.ticker },
    }
  }

  return {
    text: tr(
      `Fact: ${intel.company.ticker} last reported revenue of ${fmt.money(latestInc.revenue)}M EGP, net income of ${fmt.money(latestInc.netIncome)}M and EPS of ${latestInc.eps} for ${latestInc.period}; total assets were ${fmt.money(intel.annual.balance[0]?.totalAssets)}M against equity of ${fmt.money(intel.annual.balance[0]?.equity)}M.\n\nAnalysis: it trades at ${intel.company.pe}x earnings versus a sector average of ${bench.pe}x, with ROE of ${intel.company.roe}% versus ${bench.roe}%.\n\nInterpretation: these are criteria readings from the structured sample dataset, not investment advice.`,
      `الواقعة: آخر نتائج ${intel.company.ticker} تُظهر إيرادات ${fmt.money(latestInc.revenue)} مليون جنيه وصافي ربح ${fmt.money(latestInc.netIncome)} مليون وربحية سهم ${latestInc.eps} عن ${latestInc.period}، بإجمالي أصول ${fmt.money(intel.annual.balance[0]?.totalAssets)} مليون مقابل حقوق ملكية ${fmt.money(intel.annual.balance[0]?.equity)} مليون.\n\nالتحليل: تتداول عند ${intel.company.pe} مرة من الأرباح مقابل متوسط قطاعي ${bench.pe} مرة، بعائد على حقوق الملكية ${intel.company.roe}% مقابل ${bench.roe}%.\n\nالتفسير: هذه قراءات معايير من بيانات توضيحية وليست نصيحة استثمارية.`
    ),
    view: { kind: 'financials', ticker: intel.company.ticker },
  }
}

export function AiAgentPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const [params] = useSearchParams()

  const contextNewsId = params.get('context')
  const disclosureId = params.get('disclosureId')
  const initialTickerParam = params.get('ticker')?.toUpperCase()
  const initialPrompt = params.get('prompt')

  const loadedDisclosure = disclosureId ? getDisclosureById(disclosureId) : undefined
  const loadedNews = contextNewsId ? getNewsById(contextNewsId) : undefined

  const initialTicker = useMemo(() => {
    const candidate = initialTickerParam ?? loadedDisclosure?.ticker ?? loadedNews?.ticker?.toUpperCase()
    return candidate && COMPANIES.some((c) => c.ticker === candidate) ? candidate : 'COMI'
  }, [initialTickerParam, loadedDisclosure, loadedNews])

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const seed: ChatMessage[] = []
    if (loadedDisclosure) {
      seed.push({
        id: -2,
        role: 'assistant',
        content: tr(
          `Context loaded: ${loadedDisclosure.ticker} disclosure of ${loadedDisclosure.date}: ${loadedDisclosure.title}.\n\nFact: ${loadedDisclosure.ai.fact}\n\nAnalysis: ${loadedDisclosure.ai.analysis}`,
          `تم تحميل السياق: إفصاح ${loadedDisclosure.ticker} بتاريخ ${loadedDisclosure.date}: ${loadedDisclosure.titleAr}.\n\nالواقعة: ${loadedDisclosure.aiAr.fact}\n\nالتحليل: ${loadedDisclosure.aiAr.analysis}`
        ),
      })
    }
    if (loadedNews) {
      seed.push({
        id: -1,
        role: 'assistant',
        content: tr(
          `Context loaded: ${loadedNews.title} (${loadedNews.provenance.nameEn}, source date ${loadedNews.provenance.sourceDate}).\n\nFact: ${loadedNews.tiers.factText}\n\nAnalysis: ${loadedNews.tiers.analyticalImpact}\n\nIndicative, not a recommendation. Ask a follow-up about this item.`,
          `تم تحميل السياق: ${loadedNews.titleAr} (${loadedNews.provenance.name}، تاريخ المصدر ${loadedNews.provenance.sourceDate}).\n\nالواقعة: ${loadedNews.tiers.factTextAr}\n\nالتحليل: ${loadedNews.tiers.analyticalImpactAr}\n\nاسترشادي وليس توصية. اسأل عن هذا العنصر.`
        ),
      })
    }
    seed.push({
      id: 1,
      role: 'assistant',
      content: tr(
        'I read the structured company dataset — financial statements, disclosures, dividends, ownership and peers — and turn it into tables and charts. Every answer separates the fact, the analysis and the interpretation.',
        'أقرأ بيانات الشركات المنظمة — القوائم المالية والإفصاحات والتوزيعات والملكية والنظراء — وأحوّلها إلى جداول ورسوم. كل إجابة تفصل بين الواقعة والتحليل والتفسير.'
      ),
    })
    return seed
  })

  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [view, setView] = useState<EvidenceView>({ kind: 'financials', ticker: initialTicker })
  const promptRanRef = useRef(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || thinking) return
    setInput('')
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', content: trimmed }])
    setThinking(true)
    await new Promise((r) => setTimeout(r, 420))
    const fallback = view.kind === 'compare' ? view.tickers[0] : view.ticker
    const reply = generateAgentReply(trimmed, tr, fallback)
    setView(reply.view)
    setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', content: reply.text }])
    setThinking(false)
  }

  useEffect(() => {
    if (initialPrompt && !promptRanRef.current) {
      promptRanRef.current = true
      void sendMessage(initialPrompt)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, thinking])

  const quickPrompts = [
    tr('What are the top 3 stocks that hedge against a weaker pound?', 'ما أفضل 3 أسهم تحوطاً ضد انخفاض الجنيه؟'),
    tr('Compare COMI and ORAS', 'قارن COMI وORAS'),
    tr('Show revenue growth for TMGH', 'نمو إيرادات TMGH'),
    tr('Dividend history for ABUK', 'سجل توزيعات ABUK'),
    tr('Ownership structure of HRHO', 'هيكل ملكية HRHO'),
    tr('Latest disclosures for COMI', 'أحدث إفصاحات COMI'),
  ]

  const activeTicker = view.kind === 'compare' ? view.tickers[0] : view.ticker
  const intel = getCompanyIntel(activeTicker) ?? getCompanyIntel('COMI')!
  const chartData = [...intel.annual.income].reverse().map((r) => ({
    period: r.period,
    revenue: r.revenue,
    netIncome: r.netIncome,
  }))

  return (
    <div className="-m-4 grid min-h-[calc(100vh-5rem)] md:-m-6 lg:-m-8 xl:grid-cols-[0.82fr_1.18fr]">
      <section className="flex min-h-[560px] flex-col border-b border-border p-4 md:p-6 xl:border-b-0 xl:border-e">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="agent-gradient grid size-9 place-items-center rounded-lg">
              <Bot className="size-5" />
            </div>
            <div>
              <h1 className="text-base font-semibold">
                {tr('Stockscene AI Agent', 'وكيل Stockscene الذكي')}
              </h1>
              <p className="text-xs text-muted-foreground">
                {tr(
                  'Fact · Analysis · Interpretation separated',
                  'فصل واضح بين الواقعة والتحليل والتفسير'
                )}
              </p>
            </div>
          </div>
          <Sparkles className="size-4 text-primary" />
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto pe-1" style={{ maxHeight: '55vh' }}>
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[94%] whitespace-pre-line rounded-xl px-4 py-3 text-sm leading-6 ${
                m.role === 'user'
                  ? 'ms-auto bg-primary text-primary-foreground'
                  : 'border border-border bg-card text-foreground'
              }`}
            >
              {m.content}
            </div>
          ))}
          {thinking && (
            <div className="w-24 rounded-xl border border-border bg-card px-4 py-3 text-xs text-muted-foreground">
              {tr('Analyzing...', 'جارٍ التحليل...')}
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {quickPrompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => void sendMessage(p)}
              className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            void sendMessage(input)
          }}
          className="mt-3 flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={tr(
              'Ask about any EGX company, FX hedge, dividends, or disclosures...',
              'اسأل عن أي شركة في البورصة المصرية أو التحوط الدولاري أو التوزيعات...'
            )}
          />
          <Button type="submit" disabled={thinking || !input.trim()}>
            <Send className="size-4" />
          </Button>
        </form>
      </section>

      <section className="overflow-y-auto bg-secondary/20 p-4 md:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              {tr('Live evidence workspace', 'مساحة الأدلة والرسوم التفاعلية')}
            </div>
            <h2 className="text-lg font-semibold">
              {view.kind === 'compare'
                ? `${view.tickers[0]} vs ${view.tickers[1]}`
                : `${isAr ? intel.company.nameAr : intel.company.name} (${intel.company.ticker})`}
            </h2>
          </div>
          <Link
            to={`/stocks/${intel.company.ticker}`}
            className="text-xs font-semibold text-primary hover:underline"
          >
            {tr('Open full company page', 'افتح صفحة الشركة كاملة')} →
          </Link>
        </div>

        {view.kind === 'compare' ? (
          <SectionCard
            title={tr('Side-by-side comparison', 'مقارنة جنبًا إلى جنب')}
            subtitle={tr('Key valuation, return & leverage metrics', 'مؤشرات التقييم والربحية والرفع المالي')}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 text-start">{tr('Metric', 'المؤشر')}</th>
                    {view.tickers.map((tk) => (
                      <th key={tk} className="px-4 py-3 text-end font-mono font-bold text-primary">
                        {tk}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(() => {
                    const c1 = getCompanyIntel(view.tickers[0])!.company
                    const c2 = getCompanyIntel(view.tickers[1])!.company
                    return [
                      [tr('Price (EGP)', 'السعر (جنيه)'), c1.price.toFixed(2), c2.price.toFixed(2)],
                      [tr('Market Cap', 'القيمة السوقية'), `${c1.marketCap}B`, `${c2.marketCap}B`],
                      ['P/E', `${c1.pe}x`, `${c2.pe}x`],
                      ['P/B', `${c1.pb}x`, `${c2.pb}x`],
                      ['ROE', `${c1.roe}%`, `${c2.roe}%`],
                      [tr('Rev Growth', 'نمو الإيرادات'), fmt.pct(c1.revenueGrowth), fmt.pct(c2.revenueGrowth)],
                      [tr('Dividend Yield', 'عائد التوزيعات'), `${c1.dividend}%`, `${c2.dividend}%`],
                      ['D/E', `${c1.debtEquity}x`, `${c2.debtEquity}x`],
                    ].map(([label, v1, v2]) => (
                      <tr key={label}>
                        <td className="px-4 py-2.5 font-medium">{label}</td>
                        <td className="px-4 py-2.5 text-end font-mono">{v1}</td>
                        <td className="px-4 py-2.5 text-end font-mono">{v2}</td>
                      </tr>
                    ))
                  })()}
                </tbody>
              </table>
            </div>
          </SectionCard>
        ) : view.kind === 'dividends' ? (
          <SectionCard title={tr('Dividend distributions', 'توزيعات الأرباح')}>
            {intel.dividends.length === 0 ? (
              <p className="p-6 text-sm text-muted-foreground">
                {tr('No dividends recorded for this ticker.', 'لا توجد توزيعات مسجلة لهذا السهم.')}
              </p>
            ) : (
              <div className="divide-y divide-border">
                {intel.dividends.map((d) => (
                  <div key={d.year} className="flex items-center justify-between px-4 py-3 text-sm">
                    <div>
                      <div className="font-mono font-semibold">{d.year}</div>
                      <div className="text-xs text-muted-foreground">
                        {tr('Record', 'الاستحقاق')}: {d.recordDate}
                      </div>
                    </div>
                    <div className="text-end font-mono">
                      <div className="font-semibold text-positive">{d.perShare.toFixed(2)} EGP</div>
                      <div className="text-xs text-muted-foreground">{d.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
        ) : view.kind === 'ownership' ? (
          <SectionCard title={tr('Ownership breakdown', 'توزيع الملكية')}>
            <div className="space-y-3 p-5">
              {intel.shareholders.map((s) => (
                <div key={s.name} className="flex items-center justify-between border-b border-border pb-2 text-sm last:border-0">
                  <span>{s.name}</span>
                  <span className="font-mono font-semibold">{s.pct}%</span>
                </div>
              ))}
            </div>
          </SectionCard>
        ) : view.kind === 'disclosures' ? (
          <SectionCard title={tr('Recent disclosures', 'أحدث الإفصاحات')}>
            <div className="divide-y divide-border">
              {intel.disclosures.slice(0, 6).map((d) => (
                <Link
                  key={d.id}
                  to={`/disclosures/${d.id}`}
                  className="block px-4 py-3 hover:bg-secondary/50"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{isAr ? DISCLOSURE_CATEGORY_AR[d.category] : d.category}</span>
                    <span className="font-mono">{d.date}</span>
                  </div>
                  <div className="mt-1 text-sm font-medium">{isAr ? d.titleAr : d.title}</div>
                </Link>
              ))}
            </div>
          </SectionCard>
        ) : (
          <SectionCard
            title={tr('Annual revenue & net income (M EGP)', 'الإيرادات وصافي الربح السنوي (مليون جنيه)')}
          >
            <div className="h-64 p-4" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="period" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="revenue" name={tr('Revenue', 'الإيرادات')} fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="netIncome" name={tr('Net Income', 'صافي الربح')} fill="var(--positive)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        )}

        <SectionCard title={tr('Evidence used', 'الأدلة المستخدمة')} className="mt-4">
          <div className="space-y-2 p-4 text-xs text-muted-foreground">
            <p>
              • {tr('Annual and quarterly statements for', 'القوائم السنوية والربع سنوية لـ')}{' '}
              {intel.company.ticker} ({intel.annual.periods.join(', ')})
            </p>
            <p>
              •{' '}
              {tr(
                'Disclosure records, dividend history, shareholding and peer set',
                'سجلات الإفصاح وسجل التوزيعات والملكية ومجموعة النظراء'
              )}
            </p>
            <p>
              • {tr('Sector benchmark averages for', 'متوسطات القطاع المرجعية لـ')}{' '}
              {isAr ? intel.company.sectorAr : intel.company.sector}
            </p>
            <p>
              •{' '}
              {tr(
                'Illustrative sample dataset — facts, analysis and interpretation are shown separately and this is not investment advice.',
                'بيانات توضيحية — تُعرض الواقعة والتحليل والتفسير منفصلة، وهذه ليست نصيحة استثمارية.'
              )}
            </p>
          </div>
        </SectionCard>
      </section>
    </div>
  )
}
