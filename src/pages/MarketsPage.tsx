import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Bot, MessageSquare, Mic, Pause, Play, Radar, Star } from 'lucide-react'
import { isMarketSessionOpen, TICKER_AS_OF } from '@/components/layout/Shell'
import { NewsCard } from '@/components/NewsCard'
import {
  Button,
  ChangeBadge,
  PageHeader,
  SectionCard,
  Sparkline,
  StockMiniList,
  useWatchlist,
} from '@/components/ui/Primitives'
import { UsdRadarTable } from '@/components/UsdRadarTable'
import { getCompanyIntel } from '@/data/company-intel'
import { getMacroProfile } from '@/data/macro-profile'
import { COMPANIES, MARKET_INDICES, MARKET_SESSIONS, SECTOR_SUMMARIES } from '@/data/market'
import { getNewsForTicker, MARKET_NEWS } from '@/data/news'
import { getPortfolioWeights } from '@/lib/labs-store'
import { useThemeLang } from '@/lib/theme-lang'

const REF_TIMESTAMP = new Date('2026-11-29T23:59:59+02:00').getTime()

const EGX30 = {
  value: '30,550.24',
  change: 365.1,
  changePct: 1.21,
  turnoverEGPbn: 4.2,
  institutionsPct: 64,
}

const EGX70 = {
  value: '7,820.60',
  change: 66.5,
  changePct: 0.85,
  momentum: {
    en: 'Moderate upward momentum',
    ar: 'زخم صاعد معتدل',
  },
}

const MACRO_ANCHOR = {
  usdEgp: '48.55',
  cbeDeposit: '27.25',
  cbeLending: '28.25',
}

const LIQUIDITY_FLOW = [
  { key: 'banks', en: 'Banks', ar: 'البنوك', share: 28, change: 1.4 },
  { key: 'realestate', en: 'Real estate development', ar: 'التطوير العقاري', share: 24, change: 1.8 },
  { key: 'industry', en: 'Industry & cables', ar: 'الصناعة والكابلات', share: 16, change: 0.9 },
  {
    key: 'resources',
    en: 'Basic resources & fertilizers',
    ar: 'الموارد الأساسية والأسمدة',
    share: 14,
    change: 0.1,
  },
  { key: 'fintech', en: 'Payments & technology', ar: 'المدفوعات والتكنولوجيا', share: 10, change: 0.6 },
  { key: 'other', en: 'Other sectors', ar: 'باقي القطاعات', share: 8, change: null },
]

const BRIEFING_SECTIONS = {
  en: [
    {
      title: 'Liquidity and direction',
      text: "A positive open is expected for the EGX 30, driven by continued institutional buying in banks after CIB's strong earnings, with a test of resistance near 30,800 points.",
    },
    {
      title: 'Currency and rates',
      text: 'The pound is stable around 48.55 per dollar ahead of the new treasury bill auction. Export sectors (petrochemicals and cables) keep an attractive valuation as a direct hedge against inflation.',
    },
    {
      title: 'Stock in focus',
      text: 'Talaat Moustafa (TMGH) is targeting returns from regional projects and Ras El-Hekma, while record liquidity is heading to Elsewedy (SWDY) alongside regional energy project expansions.',
    },
  ],
  ar: [
    {
      title: 'محور السيولة والاتجاه',
      text: 'توقعات افتتاح إيجابي لمؤشر EGX 30 مدفوعاً باستمرار الزخم الشرائي للمؤسسات في قطاع البنوك بعد أرباح CIB القوية، واختبار مستويات المقاومة عند 30,800 نقطة.',
    },
    {
      title: 'محور العملة والفائدة',
      text: 'استقرار سعر صرف الجنيه عند 48.55 مع ترقب عطاء أذون الخزانة الجديد؛ القطاعات التصديرية (البتروكيماويات والأسلاك) تحافظ على جاذبية التقييم كتحوط مباشر ضد التضخم.',
    },
    {
      title: 'سهم اليوم تحت المجهر',
      text: 'سهم طلعت مصطفى (TMGH) يستهدف عوائد المشروعات الإقليمية ورأس الحكمة، وسيولة قياسية تتجه لسهم السويدي (SWDY) بالتزامن مع توسعات مشروعات الطاقة الإقليمية.',
    },
  ],
}

const WAVEFORM_BARS = Array.from(
  { length: 48 },
  (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.45) * 0.4) * 70)
)

const fmtDuration = (secs: number) =>
  `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}`

function WatchlistRiskRadar() {
  const { tr, lang } = useThemeLang()
  const { tickers } = useWatchlist()

  const alerts = useMemo(() => {
    const out: { ticker: string; en: string; ar: string }[] = []
    for (const ticker of tickers) {
      const intel = getCompanyIntel(ticker)
      if (!intel) continue
      const fv = getMacroProfile(ticker)?.fairValue
      const price = intel.company.price
      if (fv && price < fv.consensus * 0.85) {
        const disc = (((fv.consensus - price) / fv.consensus) * 100).toFixed(1)
        out.push({
          ticker,
          en: `${disc}% below the fair value of ${fv.consensus}`,
          ar: `أقل من القيمة العادلة ${fv.consensus} بنسبة ${disc}%`,
        })
      }
      for (const d of intel.disclosures) {
        const ts = new Date(`${d.date}T${d.time || '00:00'}:00+02:00`).getTime()
        if (ts <= REF_TIMESTAMP && REF_TIMESTAMP - ts <= 172800000) {
          out.push({
            ticker,
            en: `New disclosure: ${d.title}`,
            ar: `إفصاح جديد: ${d.titleAr}`,
          })
        }
      }
      if (intel.quote.avgVolume > 0 && intel.quote.volume > intel.quote.avgVolume * 1.8) {
        const mult = (intel.quote.volume / intel.quote.avgVolume).toFixed(1)
        out.push({
          ticker,
          en: `Volume ${mult}x the average`,
          ar: `الحجم ${mult} ضعف المتوسط`,
        })
      }
    }
    return out
  }, [tickers])

  return (
    <section
      className="mb-4 rounded-lg border border-border bg-card p-4"
      aria-label={tr('Watchlist risk radar', 'رادار مخاطر قائمة المتابعة')}
    >
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <Radar className="size-4 text-primary" />
        {tr('Proactive watchlist risk radar', 'رادار المخاطر الاستباقي لقائمة المتابعة')}
      </div>
      {tickers.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {tr('Star stocks to watch them here.', 'أضف أسهماً بالنجمة لمتابعتها هنا.')}{' '}
          <Star className="inline size-3.5" />
        </p>
      ) : alerts.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {tr(
            `No alerts across ${tickers.length} watched stocks.`,
            `لا تنبيهات عبر ${tickers.length} سهم متابَع.`
          )}
        </p>
      ) : (
        <ul className="space-y-1.5 text-sm">
          {alerts.map((a, idx) => (
            <li
              key={`${a.ticker}-${idx}`}
              className="flex items-center justify-between gap-3 border-b border-border pb-1.5 last:border-0"
            >
              <Link
                to={`/stocks/${a.ticker}`}
                className="font-mono font-medium text-primary hover:underline"
              >
                {a.ticker}
              </Link>
              <span className="flex-1 text-muted-foreground">{lang === 'ar' ? a.ar : a.en}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function AudioBriefingPlayer({ text }: { text: string }) {
  const { lang, tr } = useThemeLang()
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const duration = Math.max(10, Math.round(text.length / 14))

  useEffect(() => {
    if (supported) window.speechSynthesis.cancel()
    setPlaying(false)
    setProgress(0)
    return () => {
      if (supported) window.speechSynthesis.cancel()
    }
  }, [text, lang, supported])

  const toggle = () => {
    if (!supported) return
    if (playing) {
      window.speechSynthesis.cancel()
      setPlaying(false)
      return
    }
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'ar' ? 'ar-EG' : 'en-US'
    u.onboundary = (ev) => setProgress(Math.min(1, ev.charIndex / Math.max(1, text.length)))
    u.onend = () => {
      setPlaying(false)
      setProgress(0)
    }
    u.onerror = () => setPlaying(false)
    utteranceRef.current = u
    setPlaying(true)
    window.speechSynthesis.speak(u)
  }

  return (
    <div className="mt-5 flex items-center gap-4 rounded-xl border border-border bg-background/50 p-3">
      <button
        type="button"
        onClick={toggle}
        disabled={!supported}
        aria-label={playing ? tr('Pause briefing', 'إيقاف الإحاطة') : tr('Play briefing', 'تشغيل الإحاطة')}
        className="agent-gradient inline-flex size-11 shrink-0 items-center justify-center rounded-full shadow-lg disabled:opacity-40"
      >
        {playing ? (
          <Pause className="size-5" />
        ) : (
          <Play className="size-5 translate-x-px rtl:-translate-x-px" />
        )}
      </button>

      <div dir="ltr" className="flex h-10 min-w-0 flex-1 items-center gap-[3px]">
        {WAVEFORM_BARS.map((height, idx) => {
          const active = idx / WAVEFORM_BARS.length < progress
          return (
            <span
              key={idx}
              style={{ height: `${height}%`, animationDelay: `${(idx % 8) * 90}ms` }}
              className={`w-full max-w-[5px] rounded-full ${
                active ? 'bg-primary' : 'bg-muted-foreground/30'
              } ${playing ? 'animate-pulse' : ''}`}
            />
          )
        })}
      </div>

      <span dir="ltr" className="shrink-0 font-mono text-xs tracking-tight text-muted-foreground">
        {fmtDuration(progress * duration)} / {fmtDuration(duration)}
      </span>
    </div>
  )
}

function SessionBriefingCard() {
  const { lang, tr } = useThemeLang()
  const navigate = useNavigate()
  const [tab, setTab] = useState<'general' | 'mine'>('general')

  const myCards = useMemo(() => {
    const tickers = getPortfolioWeights().map((p) => p.ticker)
    return tickers.slice(0, 4).flatMap((ticker) => {
      const c = COMPANIES.find((x) => x.ticker === ticker)
      if (!c) return []
      const latestNews = getNewsForTicker(ticker)[0]
      const name = lang === 'ar' ? c.nameAr : c.name
      const chg = `${c.change > 0 ? '+' : ''}${c.change}%`
      const base = tr(
        `${name} (${ticker}) at ${c.price} EGP, ${chg} in the latest reference reading.`,
        `${name} (${ticker}) عند ${c.price} جنيه، ${chg} في آخر قراءة مرجعية.`
      )
      const extra = latestNews ? ` ${lang === 'ar' ? latestNews.titleAr : latestNews.title}.` : ''
      return [{ title: ticker, text: base + extra }]
    })
  }, [lang, tr])

  const cards = tab === 'general' ? BRIEFING_SECTIONS[lang] : myCards
  const fullSpeech = cards.map((c) => `${c.title}. ${c.text}`).join(' ')

  return (
    <section className="relative mb-6 w-full overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-r from-card via-card to-primary/10 p-5 shadow-xl md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Mic className="size-3.5" />
          {tr('Session briefing · pre-open', 'إحاطة جلسة اليوم · ما قبل الافتتاح')}
          <span className="font-mono text-muted-foreground" dir="ltr">
            · {TICKER_AS_OF}
          </span>
        </span>

        <div className="inline-flex rounded-lg border border-border p-1" role="tablist">
          {(
            [
              ['general', tr('EGX overview briefing', 'إحاطة السوق العامة (EGX Overview)')],
              ['mine', tr('My watchlist focus', 'إحاطة محفظتي وقائمتي (My Watchlist Focus)')],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`rounded-md px-3 py-1.5 text-xs transition-colors md:text-sm ${
                tab === id
                  ? 'agent-gradient font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <AudioBriefingPlayer text={fullSpeech} />

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {cards.length === 0 ? (
          <p className="text-sm text-muted-foreground md:col-span-3">
            {tr(
              'Add holdings on the Portfolio page to build this briefing.',
              'أضف أسهماً في صفحة المحفظة لتكوين هذه الإحاطة.'
            )}
          </p>
        ) : (
          cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-border bg-background/40 p-4"
            >
              <h3 className="mb-2 text-sm font-semibold text-primary">{card.title}</h3>
              <p className="text-sm leading-7 text-foreground/90">{card.text}</p>
            </div>
          ))
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {tab === 'mine'
            ? tr(
                'Built from the holdings saved in this browser. Reference readings, not a live feed.',
                'مبنية على الأسهم المحفوظة في هذا المتصفح. قراءات مرجعية وليست بثاً لحظياً.'
              )
            : tr(
                'Reference readings dated above, not a live feed. Descriptive, not a recommendation.',
                'قراءات مرجعية بالتاريخ أعلاه وليست بثاً لحظياً. وصفية وليست توصية.'
              )}
        </p>
        <button
          type="button"
          onClick={() => navigate('/ai')}
          className="inline-flex items-center gap-2 rounded-lg border border-primary/40 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/10"
        >
          <MessageSquare className="size-4" />
          {tr(
            "Discuss today's session outlook with the agent",
            'ناقش توقعات جلسة اليوم مع الوكيل الاستثماري'
          )}
        </button>
      </div>
    </section>
  )
}

export function MarketsPage() {
  const { lang, tr } = useThemeLang()
  const navigate = useNavigate()
  const [now, setNow] = useState<Date>(() => new Date())
  const [pulseFilter, setPulseFilter] = useState<'all' | 'high' | 'fx' | 'earnings'>('all')

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60000)
    return () => window.clearInterval(id)
  }, [])

  const filteredNews = useMemo(
    () =>
      MARKET_NEWS.filter((n) =>
        pulseFilter === 'high'
          ? n.impact === 'high'
          : pulseFilter === 'fx'
            ? n.topics.includes('fx')
            : pulseFilter === 'earnings'
              ? n.topics.includes('earnings')
              : true
      ).slice(0, 4),
    [pulseFilter]
  )

  const sign = (v: number) => (v > 0 ? '+' : '')

  return (
    <>
      <PageHeader
        eyebrow={tr('EGYPTIAN EXCHANGE · EGX', 'البورصة المصرية · EGX')}
        title={tr('EGX market board', 'لوحة سوق البورصة المصرية')}
        description={tr(
          'Pre-open briefing, EGX benchmarks, sector liquidity flow and the most active stocks.',
          'إحاطة ما قبل الافتتاح ومؤشرات EGX وتدفق السيولة بين القطاعات والأسهم الأكثر حركة.'
        )}
        action={
          <Button onClick={() => navigate('/ai')}>
            <Bot className="size-4" />
            {tr('Ask the agent', 'اسأل الوكيل')}
          </Button>
        }
      />

      <WatchlistRiskRadar />
      <SessionBriefingCard />

      <section aria-label={tr('EGX benchmarks', 'مؤشرات البورصة المصرية')}>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">{tr('EGX benchmarks', 'مؤشرات البورصة المصرية')}</h2>
          <span className="text-xs text-muted-foreground">
            {tr('Live readings as of', 'قراءات لحظية بتاريخ')}{' '}
            <span dir="ltr" className="font-mono">
              {TICKER_AS_OF}
            </span>{' '}
            · {tr('live', 'لحظية')}
          </span>
        </div>

        <div className="grid gap-3 lg:grid-cols-3">
          <div className="lift rounded-xl border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div className="text-sm text-muted-foreground">EGX 30</div>
              <ChangeBadge value={EGX30.changePct} />
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tracking-tight">{EGX30.value}</div>
            <div dir="ltr" className="mt-1 font-mono text-sm text-positive">
              {sign(EGX30.change)}
              {EGX30.change.toFixed(2)} ({sign(EGX30.changePct)}
              {EGX30.changePct.toFixed(2)}%)
            </div>
            <dl className="mt-4 space-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <dt>{tr('Total traded value', 'إجمالي قيم التداول')}</dt>
                <dd className="font-mono text-foreground" dir="ltr">
                  {EGX30.turnoverEGPbn} {tr('bn EGP', 'مليار جنيه')}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>{tr('Institutional share of trading', 'توزيع تداولات المؤسسات')}</dt>
                <dd className="font-mono text-foreground" dir="ltr">
                  {EGX30.institutionsPct}%
                </dd>
              </div>
            </dl>
          </div>

          <div className="lift rounded-xl border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div className="text-sm text-muted-foreground">EGX 70 EWI</div>
              <ChangeBadge value={EGX70.changePct} />
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tracking-tight">{EGX70.value}</div>
            <div dir="ltr" className="mt-1 font-mono text-sm text-positive">
              {sign(EGX70.change)}
              {EGX70.change.toFixed(2)} ({sign(EGX70.changePct)}
              {EGX70.changePct.toFixed(2)}%)
            </div>
            <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
              {tr('Retail risk appetite signal', 'إشارة شهية المخاطرة للمستثمرين الأفراد')}:{' '}
              <span className="font-semibold text-foreground">{EGX70.momentum[lang]}</span>
            </div>
          </div>

          <div className="lift rounded-xl border border-border bg-card p-5">
            <div className="text-sm text-muted-foreground">
              {tr('Exchange rate and rates (macro anchor)', 'سعر الصرف والفائدة (Macro Anchor)')}
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold tracking-tight" dir="ltr">
              {MACRO_ANCHOR.usdEgp}{' '}
              <span className="text-sm text-muted-foreground">EGP / USD</span>
            </div>
            <dl className="mt-4 space-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
              <div className="text-[10px] font-semibold uppercase tracking-wider">
                {tr('CBE corridor', 'كوريدور البنك المركزي المصري (CBE)')}
              </div>
              <div className="flex justify-between">
                <dt>{tr('Deposit', 'الإيداع')}</dt>
                <dd className="font-mono text-foreground" dir="ltr">
                  {MACRO_ANCHOR.cbeDeposit}%
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>{tr('Lending', 'الإقراض')}</dt>
                <dd className="font-mono text-foreground" dir="ltr">
                  {MACRO_ANCHOR.cbeLending}%
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold">
            {tr('Sector liquidity flow', 'رادار تدفق السيولة بين القطاعات')}
          </h3>
          <div dir="ltr" className="mb-4 flex h-3 w-full overflow-hidden rounded-full bg-muted">
            {LIQUIDITY_FLOW.map((s) => (
              <div
                key={s.key}
                style={{ width: `${s.share}%` }}
                className={`${
                  s.change === null
                    ? 'bg-muted-foreground/40'
                    : s.change >= 0.5
                      ? 'bg-positive'
                      : s.change > 0
                        ? 'bg-positive/60'
                        : 'bg-negative'
                } border-e border-background last:border-e-0`}
                title={`${lang === 'ar' ? s.ar : s.en} ${s.share}%`}
              />
            ))}
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {LIQUIDITY_FLOW.map((s) => (
              <li
                key={s.key}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background/40 px-3 py-2 text-sm"
              >
                <span className="min-w-0 truncate">{lang === 'ar' ? s.ar : s.en}</span>
                <span className="flex shrink-0 items-center gap-3 font-mono text-xs" dir="ltr">
                  <span className="text-muted-foreground">{s.share}%</span>
                  {s.change !== null && (
                    <span className={s.change >= 0.5 ? 'text-positive' : 'text-muted-foreground'}>
                      {sign(s.change)}
                      {s.change.toFixed(1)}%
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            {tr(
              "Share of today's liquidity per sector and sector move, live readings.",
              'حصة كل قطاع من السيولة وحركة القطاع، قراءات لحظية.'
            )}
          </p>
        </div>
      </section>

      <div className="mb-3 mt-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{tr('Global context', 'السياق العالمي')}</h2>
        <span className="text-xs text-muted-foreground">{tr('Live readings', 'قراءات لحظية')}</span>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {MARKET_INDICES.map((idx) => (
          <div key={idx.name} className="lift rounded-lg border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-xs text-muted-foreground">{idx.name}</div>
                <div className="truncate text-[10px] text-muted-foreground">
                  {lang === 'ar' ? idx.regionAr : idx.region}
                </div>
                <div dir="ltr" className="mt-2 font-mono text-2xl">
                  {idx.value}
                </div>
              </div>
              <ChangeBadge value={idx.change} />
            </div>
            <div className="mt-4 h-12">
              <Sparkline points={idx.points} positive={idx.change >= 0} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {MARKET_SESSIONS.map((s) => {
          const isOpen = isMarketSessionOpen(s.zone, s.open, s.close, undefined, now)
          return (
            <div key={s.name} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <i
                    className={`size-1.5 shrink-0 rounded-full ${
                      isOpen ? 'bg-positive' : 'bg-muted-foreground/50'
                    }`}
                  />
                  <span className="truncate text-sm font-medium">
                    {lang === 'ar' ? s.nameAr : s.name}
                  </span>
                </div>
                <ChangeBadge value={s.change} />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
                <span className="font-mono">{s.hours}</span>
                <span>{isOpen ? tr('Open', 'مفتوحة') : tr('Closed', 'مغلقة')}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
        <SectionCard
          title={tr('Market breadth', 'اتساع السوق')}
          subtitle={tr(
            'Advancers, decliners and sector participation',
            'أداء الأسهم والقطاعات خلال الجلسة'
          )}
        >
          <div className="grid grid-cols-3 border-b border-border">
            <div className="p-5">
              <div className="text-xs text-muted-foreground">{tr('Advancers', 'صاعدة')}</div>
              <div className="mt-1 font-mono text-2xl text-positive">92</div>
            </div>
            <div className="border-x border-border p-5">
              <div className="text-xs text-muted-foreground">{tr('Decliners', 'هابطة')}</div>
              <div className="mt-1 font-mono text-2xl text-negative">61</div>
            </div>
            <div className="p-5">
              <div className="text-xs text-muted-foreground">{tr('Unchanged', 'ثابتة')}</div>
              <div className="mt-1 font-mono text-2xl">18</div>
            </div>
          </div>
          <div className="grid min-h-64 grid-cols-6 gap-1 p-3">
            {SECTOR_SUMMARIES.map((sec, idx) => (
              <div
                key={sec.name}
                className={`flex min-h-20 flex-col justify-between rounded-md p-3 ${
                  sec.change >= 0
                    ? 'bg-positive/15 text-positive'
                    : 'bg-negative/15 text-negative'
                } ${idx === 0 || idx === 6 ? 'col-span-3' : 'col-span-2'}`}
              >
                <span className="text-xs font-medium">{lang === 'ar' ? sec.nameAr : sec.name}</span>
                <span dir="ltr" className="font-mono text-lg">
                  {sec.change > 0 ? '+' : ''}
                  {sec.change}%
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title={tr('AI market brief', 'موجز السوق بالذكاء الاصطناعي')}
          subtitle={tr('Descriptive reading, reference data', 'قراءة وصفية، قراءات مرجعية')}
        >
          <div className="p-5">
            <div className="mb-5 flex size-10 items-center justify-center rounded-md bg-ai/15 text-ai">
              <Bot className="size-5" />
            </div>
            <p className="text-base leading-7">
              {tr(
                'Market activity is concentrated in selected banking and industrial names, while sector performance remains mixed. Breadth is moderately positive with improving liquidity.',
                'يتركز نشاط السوق حاليًا في أسهم مختارة من البنوك والصناعة، بينما يظل أداء القطاعات متباينًا. اتساع السوق إيجابي بصورة معتدلة مع تحسن السيولة.'
              )}
            </p>
            <div className="mt-5 border-t border-border pt-4">
              <Button variant="outline" className="w-full" onClick={() => navigate('/ai')}>
                {tr("Analyze today's session", 'حلّل حركة اليوم')}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </Button>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <SectionCard title={tr('Top gainers', 'الأكثر صعودًا')}>
          <StockMiniList
            items={[...COMPANIES].sort((a, b) => b.change - a.change).slice(0, 5)}
            onSelect={(c) => navigate(`/stocks/${c.ticker}`)}
          />
        </SectionCard>
        <SectionCard title={tr('Most active', 'الأكثر نشاطًا')}>
          <StockMiniList
            items={[...COMPANIES].sort((a, b) => b.volume - a.volume).slice(0, 5)}
            onSelect={(c) => navigate(`/stocks/${c.ticker}`)}
          />
        </SectionCard>
      </div>

      <div className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">{tr('Market Pulse', 'نبض السوق المالي')}</h2>
            <p className="text-xs text-muted-foreground">
              {tr(
                'Real-time disclosures and AI-powered impact assessments',
                'أحدث الإفصاحات وتحليلات الذكاء الاصطناعي الفورية لتحركات السوق'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', tr('All', 'الكل')],
                ['high', tr('⚡ Urgent & decisive', '⚡ عاجل وحاسم')],
                ['fx', tr('🛡️ FX & USD hedge', '🛡️ تحوط العملة والدولار')],
                ['earnings', tr('📈 Results & earnings', '📈 نتائج وأرباح')],
              ] as const
            ).map(([id, label]) => (
              <Button
                key={id}
                size="sm"
                variant={pulseFilter === id ? 'default' : 'outline'}
                onClick={() => setPulseFilter(id)}
                className="h-7 text-xs"
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {filteredNews.map((n) => (
            <NewsCard key={n.id} news={n} compact />
          ))}
          {filteredNews.length === 0 && (
            <p className="col-span-full rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              {tr('No alerts in this category yet', 'لا توجد تنبيهات في هذا التصنيف بعد')}
            </p>
          )}
        </div>

        <UsdRadarTable />
      </div>
    </>
  )
}
