import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  Globe,
  Mail,
  MapPin,
  Shield,
  Star,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import { NewsFeedSection } from '@/components/NewsCard'
import {
  Button,
  ChangeBadge,
  SectionCard,
  useWatchlist,
} from '@/components/ui/Primitives'
import {
  DATASET_AS_OF,
  DISCLOSURE_CATEGORY_AR,
  fmt,
  getCompanyIntel,
  getSectorBenchmarks,
  STATEMENT_UNIT,
  type PriceRangeKey,
} from '@/data/company-intel'
import { getDetailedProfile } from '@/data/company-profiles'
import { getMacroProfile } from '@/data/macro-profile'
import { COMPANIES } from '@/data/market'
import { getNewsForTicker } from '@/data/news'
import { getTechnicals } from '@/data/technicals'
import { useThemeLang } from '@/lib/theme-lang'

const RANGES: PriceRangeKey[] = ['1D', '1W', '1M', '3M', '6M', '1Y', '3Y', '5Y']

type TabId = 'profile' | 'overview' | 'financials' | 'technicals' | 'dividends' | 'disclosures' | 'peers'

export function StockDetailPage() {
  const { ticker = 'COMI' } = useParams()
  const navigate = useNavigate()
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const { has, toggle } = useWatchlist()

  const intel = useMemo(() => getCompanyIntel(ticker), [ticker])
  const detailedProfile = useMemo(() => getDetailedProfile(ticker), [ticker])
  const tech = useMemo(() => getTechnicals(ticker), [ticker])
  const macro = useMemo(() => getMacroProfile(ticker), [ticker])

  const [tab, setTab] = useState<TabId>('profile')
  const [range, setRange] = useState<PriceRangeKey>('1Y')
  const [periodMode, setPeriodMode] = useState<'annual' | 'quarterly'>('annual')

  if (!intel) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <h1 className="text-2xl font-semibold">{tr('Company not found', 'الشركة غير موجودة')}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {tr(
            `Ticker "${ticker.toUpperCase()}" is not in the 13 selected EGX stocks list.`,
            `الرمز "${ticker.toUpperCase()}" غير موجود في قائمة الـ 13 شركة المختارة في البورصة المصرية.`
          )}
        </p>
        <Link to="/stocks" className="mt-5 inline-block text-sm text-primary hover:underline">
          {tr('Back to EGX stocks', 'العودة إلى قائمة الأسهم')}
        </Link>
      </div>
    )
  }

  const { company } = intel
  const benchmarks = getSectorBenchmarks(company.sector)
  const statements = periodMode === 'annual' ? intel.annual : intel.quarterly
  const series = intel.priceSeries[range]
  const rangePerf = intel.performance[range]
  const tickerNews = getNewsForTicker(company.ticker)
  const peerCompanies = [
    company,
    ...intel.peers
      .map((t) => COMPANIES.find((c) => c.ticker === t))
      .filter((c): c is NonNullable<typeof c> => !!c),
  ]

  const chartDataRev = [...statements.income].reverse().map((row) => ({
    period: row.period,
    revenue: row.revenue,
    netIncome: row.netIncome,
  }))

  const tabs: { id: TabId; label: string }[] = [
    { id: 'profile', label: tr('Company Profile', 'الملف التعريفي') },
    { id: 'overview', label: tr('Overview & Chart', 'نظرة عامة والشارت') },
    { id: 'financials', label: tr('Financials', 'القوائم المالية') },
    { id: 'technicals', label: tr('Technicals', 'التحليل الفني') },
    { id: 'dividends', label: tr('Dividends & Ownership', 'التوزيعات والملكية') },
    { id: 'disclosures', label: tr('Disclosures', 'الإفصاحات') },
    { id: 'peers', label: tr('Peers', 'النظراء') },
  ]

  const strokeColor = rangePerf >= 0 ? 'var(--positive)' : 'var(--negative)'

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/stocks"
          className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5 rtl:-scale-x-100" />
          {tr('All companies', 'كل الشركات')}
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-bold text-primary">
                {company.ticker}
              </span>
              <span className="text-xs text-muted-foreground">
                {isAr ? company.sectorAr : company.sector} · EGX
              </span>
              <span className="font-mono text-[11px] text-muted-foreground" dir="ltr">
                ISIN {intel.profile.isin}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-semibold md:text-3xl">
              {isAr ? company.nameAr : company.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <span dir="ltr" className="font-mono text-3xl font-semibold tabular-nums">
                {company.price.toFixed(2)}{' '}
                <span className="text-sm font-normal text-muted-foreground">EGP</span>
              </span>
              <ChangeBadge value={company.change} />
              <span className="text-xs text-muted-foreground">
                {tr('As of', 'بتاريخ')}{' '}
                <span dir="ltr" className="font-mono">
                  {company.priceAsOf ?? DATASET_AS_OF}
                </span>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              onClick={() => toggle(company.ticker)}
              className="gap-2"
            >
              <Star
                className={`size-4 ${has(company.ticker) ? 'fill-primary text-primary' : ''}`}
              />
              {has(company.ticker)
                ? tr('Watching', 'في المتابعة')
                : tr('Add to watchlist', 'أضف للمتابعة')}
            </Button>
            <Button onClick={() => navigate(`/ai?ticker=${company.ticker}`)}>
              <Bot className="size-4" />
              {tr('Analyze with AI', 'حلّل بالذكاء الاصطناعي')}
            </Button>
          </div>
        </div>
      </div>

      {macro && (
        <div className="grid gap-3 md:grid-cols-3">
          {macro.fairValue && (
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <TrendingUp className="size-4" />
                {tr('Fair value range (illustrative)', 'نطاق القيمة العادلة (استرشادي)')}
              </div>
              <div dir="ltr" className="mt-2 font-mono text-2xl font-semibold">
                {macro.fairValue.consensus} EGP
              </div>
              <div className="mt-1 text-xs text-muted-foreground" dir="ltr">
                Min {macro.fairValue.min} · Max {macro.fairValue.max} EGP
                {macro.egx30Weight ? ` · EGX30 ${macro.egx30Weight}%` : ''}
              </div>
            </div>
          )}
          {macro.macroRadar.usdSensitivity && (
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                <Shield className="size-4 text-positive" />
                {tr('USD hedge score', 'درجة التحوط الدولاري')}
              </div>
              <div dir="ltr" className="mt-2 font-mono text-2xl font-semibold text-positive">
                {macro.macroRadar.usdSensitivity.score}/100
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {isAr
                  ? (macro.macroRadar.usdSensitivity.stanceAr ?? macro.macroRadar.usdSensitivity.tier)
                  : (macro.macroRadar.usdSensitivity.stanceEn ?? macro.macroRadar.usdSensitivity.tier)}
              </p>
            </div>
          )}
          {macro.macroRadar.interestRateSensitivity && (
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs font-semibold text-muted-foreground">
                {tr('Interest rate resilience', 'مرونة أسعار الفائدة')}
              </div>
              <div dir="ltr" className="mt-2 font-mono text-2xl font-semibold text-primary">
                {macro.macroRadar.interestRateSensitivity.score}/100
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {isAr
                  ? (macro.macroRadar.interestRateSensitivity.stanceAr ??
                    tr('Rate-cycle sensitivity index', 'مؤشر حساسية دورة الفائدة'))
                  : (macro.macroRadar.interestRateSensitivity.stanceEn ??
                    tr('Rate-cycle sensitivity index', 'مؤشر حساسية دورة الفائدة'))}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex gap-1.5 overflow-x-auto border-b border-border pb-2" role="tablist">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
              tab === item.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && detailedProfile && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
            <SectionCard
              title={tr('Executive Company Profile', 'الملف التعريفي التنفيذي للشركة')}
              subtitle={`${company.ticker} · ${isAr ? company.sectorAr : company.sector}`}
            >
              <div className="space-y-5 p-5">
                <p className="text-sm leading-7 text-foreground/90">
                  {isAr ? detailedProfile.overviewAr : detailedProfile.overviewEn}
                </p>

                <div className="rounded-lg border border-primary/25 bg-primary/5 p-4">
                  <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-primary">
                    <Shield className="size-4" />
                    {tr('FX & Macro Profile', 'ملف حساسية العملة والاقتصاد الكلي')}
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {isAr ? detailedProfile.fxProfileAr : detailedProfile.fxProfileEn}
                  </p>
                </div>

                <div>
                  <h3 className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Briefcase className="size-3.5 text-primary" />
                    {tr('Core Business Segments', 'قطاعات الأعمال الرئيسية')}
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(isAr ? detailedProfile.segmentsAr : detailedProfile.segmentsEn).map(
                      (seg) => (
                        <div
                          key={seg}
                          className="rounded-lg border border-border bg-secondary/40 px-3 py-2.5 text-xs font-medium"
                        >
                          {seg}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title={tr('Corporate Identity & Contacts', 'بيانات الشركة والتواصل')}
              subtitle={`EGX #${company.rank} · ${intel.profile.isin}`}
            >
              <dl className="divide-y divide-border text-sm">
                <div className="flex items-start justify-between gap-3 px-4 py-3">
                  <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Building2 className="size-3.5" />
                    {tr('EGX Sector', 'قطاع البورصة')}
                  </dt>
                  <dd className="text-end text-xs font-semibold">
                    {isAr ? company.sectorAr : company.sector}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 px-4 py-3">
                  <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="size-3.5" />
                    {tr('Founded / Listed', 'التأسيس / القيد')}
                  </dt>
                  <dd dir="ltr" className="font-mono text-xs">
                    {detailedProfile.founded} · {intel.profile.listingDate}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 px-4 py-3">
                  <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {tr('Headquarters', 'المقر الرئيسي')}
                  </dt>
                  <dd className="text-end text-xs">
                    {isAr ? detailedProfile.hqAr : detailedProfile.hqEn}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 px-4 py-3">
                  <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                    <UserCheck className="size-3.5" />
                    {tr('Leadership', 'الإدارة التنفيذية')}
                  </dt>
                  <dd className="text-end text-xs">
                    {isAr ? detailedProfile.ceoAr : detailedProfile.ceoEn}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 px-4 py-3">
                  <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Globe className="size-3.5" />
                    {tr('Website', 'الموقع الرسمي')}
                  </dt>
                  <dd dir="ltr" className="font-mono text-xs text-primary">
                    {detailedProfile.website}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 px-4 py-3">
                  <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="size-3.5" />
                    {tr('Investor Relations', 'علاقات المستثمرين')}
                  </dt>
                  <dd dir="ltr" className="font-mono text-xs">
                    {detailedProfile.irEmail}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 px-4 py-3">
                  <dt className="text-xs text-muted-foreground">
                    {tr('Shares / Free Float', 'الأسهم / التداول الحر')}
                  </dt>
                  <dd dir="ltr" className="font-mono text-xs">
                    {fmt.money(intel.profile.sharesOutstanding)}M · {intel.profile.freeFloat}%
                  </dd>
                </div>
              </dl>
            </SectionCard>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <SectionCard
              title={tr('Key Strengths & Value Drivers', 'نقاط القوة ومحركات القيمة')}
              action={<CheckCircle2 className="size-4 text-positive" />}
            >
              <ul className="space-y-3 p-5 text-sm">
                {(isAr ? detailedProfile.highlightsAr : detailedProfile.highlightsEn).map(
                  (point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-positive" />
                      <span className="leading-6 text-foreground/90">{point}</span>
                    </li>
                  )
                )}
              </ul>
            </SectionCard>

            <SectionCard
              title={tr('Key Risk Factors', 'أبرز عوامل المخاطرة')}
              action={<AlertTriangle className="size-4 text-warning" />}
            >
              <ul className="space-y-3 p-5 text-sm">
                {(isAr ? detailedProfile.risksAr : detailedProfile.risksEn).map((risk) => (
                  <li key={risk} className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" />
                    <span className="leading-6 text-foreground/90">{risk}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </div>
        </div>
      )}

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
            <SectionCard
              title={tr('Price & performance', 'السعر والأداء')}
              subtitle={tr(
                `Simulated price trajectory (${range})`,
                `مسار السعر التوضيحي (${range})`
              )}
              action={
                <div className="flex flex-wrap gap-1">
                  {RANGES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRange(r)}
                      className={`rounded px-2 py-1 font-mono text-xs transition-colors ${
                        range === r
                          ? 'bg-primary font-semibold text-primary-foreground'
                          : 'text-muted-foreground hover:bg-secondary'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              }
            >
              <div className="p-4">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {tr('Period change', 'تغير الفترة')} ({range})
                  </span>
                  <ChangeBadge value={rangePerf} />
                </div>
                <div className="h-64 w-full" dir="ltr">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={series}>
                      <defs>
                        <linearGradient id="stockPriceGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={strokeColor} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="t" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                      <YAxis
                        domain={['auto', 'auto']}
                        tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                      />
                      <Tooltip
                        contentStyle={{
                          background: 'var(--card)',
                          border: '1px solid var(--border)',
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke={strokeColor}
                        strokeWidth={2}
                        fill="url(#stockPriceGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title={tr('Key figures', 'الأرقام الرئيسية')}
              subtitle={tr('Compared against sector averages', 'مقارنة بمتوسطات القطاع')}
            >
              <dl className="divide-y divide-border text-sm">
                {[
                  [tr('Market cap', 'القيمة السوقية'), `EGP ${company.marketCap}B`, `${benchmarks.marketCap}B`],
                  [tr('P/E ratio', 'مكرر الربحية'), fmt.x(company.pe), fmt.x(benchmarks.pe)],
                  [tr('P/B ratio', 'مضاعف القيمة الدفترية'), fmt.x(company.pb), fmt.x(benchmarks.pb)],
                  [tr('ROE', 'العائد على حقوق الملكية'), `${company.roe}%`, `${benchmarks.roe}%`],
                  [tr('ROA', 'العائد على الأصول'), `${company.roa}%`, `${benchmarks.roa}%`],
                  [tr('Revenue growth', 'نمو الإيرادات'), fmt.pct(company.revenueGrowth), fmt.pct(benchmarks.revenueGrowth)],
                  [tr('Dividend yield', 'عائد التوزيعات'), `${company.dividend}%`, `${benchmarks.dividend}%`],
                  [tr('Debt / equity', 'الدين / حقوق الملكية'), `${company.debtEquity}x`, `${benchmarks.debtEquity}x`],
                  [tr('52W range', 'نطاق 52 أسبوع'), `${intel.quote.low52} – ${intel.quote.high52}`, '—'],
                ].map(([label, val, bench]) => (
                  <div key={label} className="flex items-center justify-between px-4 py-2.5">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="flex items-center gap-3 font-mono" dir="ltr">
                      <span className="font-semibold text-foreground">{val}</span>
                      <span className="text-[11px] text-muted-foreground">({bench})</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </SectionCard>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard
              title={tr('AI research note', 'مذكرة أبحاث الذكاء الاصطناعي')}
              subtitle={tr(
                'Generated from the structured sample dataset — not investment advice',
                'مولّدة من البيانات التوضيحية المهيكلة — وليست نصيحة استثمارية'
              )}
            >
              <div className="space-y-3 p-5 text-sm leading-relaxed">
                <div className="border-s-2 border-sky-500 ps-3">
                  <div className="text-[10px] font-bold uppercase text-sky-500">
                    {tr('Fact', 'الواقعة')}
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    {tr(
                      `${company.name} trades at ${company.price.toFixed(2)} EGP (${company.pe}x P/E) with ROE of ${company.roe}% and revenue growth of ${fmt.pct(company.revenueGrowth)}.`,
                      `يتداول سهم ${company.nameAr} عند ${company.price.toFixed(2)} جنيه (مكرر ربحية ${company.pe}x) مع عائد على حقوق الملكية ${company.roe}% ونمو إيرادات ${fmt.pct(company.revenueGrowth)}.`
                    )}
                  </p>
                </div>
                <div className="border-s-2 border-primary ps-3">
                  <div className="text-[10px] font-bold uppercase text-primary">
                    {tr('Analysis', 'التحليل')}
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    {tr(
                      `Valuation sits ${company.pe <= benchmarks.pe ? 'below' : 'above'} the ${company.sector} sector average of ${benchmarks.pe}x while debt-to-equity is ${company.debtEquity}x (sector ${benchmarks.debtEquity}x).`,
                      `يقع التقييم ${company.pe <= benchmarks.pe ? 'أقل من' : 'أعلى من'} متوسط قطاع ${company.sectorAr} البالغ ${benchmarks.pe}x بينما يبلغ الدين لحقوق الملكية ${company.debtEquity}x (متوسط القطاع ${benchmarks.debtEquity}x).`
                    )}
                  </p>
                </div>
                <div className="border-s-2 border-warning ps-3">
                  <div className="text-[10px] font-bold uppercase text-warning">
                    {tr('Interpretation', 'التفسير')}
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    {tr(
                      'Descriptive snapshot from the Stockscene dataset for research workflows; review full filings before making any capital decision.',
                      'لقطة وصفية من بيانات Stockscene لأغراض البحث؛ راجع الإفصاحات الكاملة قبل اتخاذ أي قرار استثماري.'
                    )}
                  </p>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title={tr('Company profile', 'الملف التعريفي للشركة')}
              subtitle={intel.profile.website}
            >
              <dl className="grid grid-cols-2 gap-4 p-5 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">{tr('Listing date', 'تاريخ القيد')}</dt>
                  <dd className="mt-1 font-mono">{intel.profile.listingDate}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {tr('Fiscal year end', 'نهاية السنة المالية')}
                  </dt>
                  <dd className="mt-1">{intel.profile.fiscalYearEnd}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    {tr('Shares outstanding (M)', 'عدد الأسهم (مليون)')}
                  </dt>
                  <dd className="mt-1 font-mono">{fmt.money(intel.profile.sharesOutstanding)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">{tr('Free float', 'الأسهم الحرة')}</dt>
                  <dd className="mt-1 font-mono">{intel.profile.freeFloat}%</dd>
                </div>
                {intel.profile.auditor && (
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {tr('External auditor', 'مراقب الحسابات')}
                    </dt>
                    <dd className="mt-1 flex items-center gap-1.5">
                      <Building2 className="size-3.5 text-muted-foreground" />
                      {intel.profile.auditor}
                    </dd>
                  </div>
                )}
                {intel.profile.ir.email && (
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {tr('Investor relations', 'علاقات المستثمرين')}
                    </dt>
                    <dd className="mt-1 flex items-center gap-1.5 font-mono text-xs">
                      <Globe className="size-3.5 text-muted-foreground" />
                      {intel.profile.ir.email}
                    </dd>
                  </div>
                )}
              </dl>
            </SectionCard>
          </div>

          {tickerNews.length > 0 && (
            <SectionCard
              title={tr('Company pulse & alerts', 'أخبار وتنبيهات الشركة')}
              subtitle={tr('Related items in Market Pulse', 'الأخبار المرتبطة في نبض السوق')}
            >
              <div className="p-4">
                <NewsFeedSection items={tickerNews} />
              </div>
            </SectionCard>
          )}
        </div>
      )}

      {tab === 'financials' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground">
              {tr(`All figures in EGP ${STATEMENT_UNIT}`, `جميع الأرقام بالمليون جنيه مصري`)}
            </div>
            <div className="inline-flex rounded-md border border-border p-1 text-xs">
              {(['annual', 'quarterly'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPeriodMode(m)}
                  className={`rounded px-3 py-1 font-medium ${
                    periodMode === m ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {m === 'annual' ? tr('Annual', 'سنوي') : tr('Quarterly', 'ربع سنوي')}
                </button>
              ))}
            </div>
          </div>

          <SectionCard title={tr('Revenue & net income trend', 'اتجاه الإيرادات وصافي الربح')}>
            <div className="h-64 p-4" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartDataRev}>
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
                  <Bar
                    dataKey="revenue"
                    name={tr('Revenue', 'الإيرادات')}
                    fill="var(--primary)"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="netIncome"
                    name={tr('Net Income', 'صافي الربح')}
                    fill="var(--positive)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title={tr('Income statement', 'قائمة الدخل')}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 text-start">{tr('Line item', 'البند')}</th>
                    {statements.periods.map((p) => (
                      <th key={p} className="px-4 py-3 text-end font-mono">
                        {p}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(
                    [
                      [tr('Revenue', 'الإيرادات'), (r) => fmt.money(r.revenue)],
                      [tr('Operating income', 'الربح التشغيلي'), (r) => fmt.money(r.operatingIncome)],
                      [tr('Pre-tax income', 'الربح قبل الضريبة'), (r) => fmt.money(r.pretaxIncome)],
                      [tr('Income tax', 'ضريبة الدخل'), (r) => fmt.money(r.incomeTax)],
                      [tr('Net income', 'صافي الربح'), (r) => fmt.money(r.netIncome)],
                      [tr('EPS (EGP)', 'ربحية السهم (جنيه)'), (r) => r.eps.toFixed(2)],
                    ] as [string, (r: (typeof statements.income)[number]) => string][]
                  ).map(([label, getter]) => (
                    <tr key={label}>
                      <td className="px-4 py-2.5 font-medium">{label}</td>
                      {statements.income.map((row) => (
                        <td key={row.period} className="px-4 py-2.5 text-end font-mono" dir="ltr">
                          {getter(row)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard title={tr('Balance sheet', 'الميزانية العمومية')}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2.5 text-start">{tr('Item', 'البند')}</th>
                      {statements.periods.map((p) => (
                        <th key={p} className="px-3 py-2.5 text-end font-mono">
                          {p}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {(
                      [
                        [tr('Total assets', 'إجمالي الأصول'), (r) => fmt.money(r.totalAssets)],
                        [tr('Total liabilities', 'إجمالي الالتزامات'), (r) => fmt.money(r.totalLiabilities)],
                        [tr('Shareholders equity', 'حقوق الملكية'), (r) => fmt.money(r.equity)],
                        [tr('Cash & equiv.', 'النقدية'), (r) => fmt.money(r.cash)],
                      ] as [string, (r: (typeof statements.balance)[number]) => string][]
                    ).map(([label, getter]) => (
                      <tr key={label}>
                        <td className="px-4 py-2.5 font-medium">{label}</td>
                        {statements.balance.map((row) => (
                          <td key={row.period} className="px-3 py-2.5 text-end font-mono" dir="ltr">
                            {getter(row)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>

            <SectionCard title={tr('Cash flow statement', 'قائمة التدفقات النقدية')}>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2.5 text-start">{tr('Item', 'البند')}</th>
                      {statements.periods.map((p) => (
                        <th key={p} className="px-3 py-2.5 text-end font-mono">
                          {p}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {(
                      [
                        [tr('Operating CF', 'التدفق التشغيلي'), (r) => fmt.money(r.operating)],
                        [tr('Investing CF', 'التدفق الاستثماري'), (r) => fmt.money(r.investing)],
                        [tr('Financing CF', 'التدفق التمويلي'), (r) => fmt.money(r.financing)],
                        [tr('Ending cash', 'النقدية آخر الفترة'), (r) => fmt.money(r.cashEnd)],
                      ] as [string, (r: (typeof statements.cash)[number]) => string][]
                    ).map(([label, getter]) => (
                      <tr key={label}>
                        <td className="px-4 py-2.5 font-medium">{label}</td>
                        {statements.cash.map((row) => (
                          <td key={row.period} className="px-3 py-2.5 text-end font-mono" dir="ltr">
                            {getter(row)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </div>
        </div>
      )}

      {tab === 'technicals' && tech && (
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [tr('RSI (14)', 'مؤشر RSI (14)'), `${tech.rsi}`, tech.rsiState],
              [tr('MACD', 'مؤشر MACD'), `${tech.macd}`, `Signal ${tech.macdSignal}`],
              [tr('50D / 200D MA', 'متوسط 50 / 200 يوم'), `${tech.ma50} / ${tech.ma200}`, tech.maContext],
              [tr('Volume ratio', 'نسبة حجم التداول'), `${tech.volumeRatio}x`, `${tech.rangePosition}% of 52W range`],
            ].map(([label, val, sub]) => (
              <div key={label} className="rounded-xl border border-border bg-card p-4">
                <div className="text-xs text-muted-foreground">{label}</div>
                <div dir="ltr" className="mt-2 font-mono text-2xl font-semibold">
                  {val}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
              </div>
            ))}
          </div>

          <SectionCard title={tr('Price & momentum', 'السعر والزخم')} subtitle="260-session simulated price series">
            <div className="h-64 p-4" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tech.series.slice(-90)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="t" tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} interval={14} />
                  <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line type="monotone" dataKey="price" stroke="var(--primary)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title={tr('RSI & MACD oscillators', 'مؤشرات الزخم RSI و MACD')}>
            <div className="h-56 p-4" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tech.oscillators.slice(-90)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="t" tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} interval={14} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line type="monotone" dataKey="rsi" name="RSI (14)" stroke="var(--chart-3)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>
      )}

      {tab === 'dividends' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard title={tr('Dividend history', 'سجل التوزيعات')}>
            {intel.dividends.length === 0 ? (
              <p className="p-6 text-sm text-muted-foreground">
                {tr(
                  'No cash dividends recorded in the sample dataset for this company.',
                  'لا توجد توزيعات نقدية مسجلة في البيانات التوضيحية لهذه الشركة.'
                )}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2.5 text-start">{tr('Year', 'السنة')}</th>
                      <th className="px-4 py-2.5 text-end">{tr('Per share', 'للسهم')}</th>
                      <th className="px-4 py-2.5 text-start">{tr('Record date', 'تاريخ الاستحقاق')}</th>
                      <th className="px-4 py-2.5 text-start">{tr('Status', 'الحالة')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {intel.dividends.map((d) => (
                      <tr key={d.year}>
                        <td className="px-4 py-2.5 font-mono">{d.year}</td>
                        <td className="px-4 py-2.5 text-end font-mono" dir="ltr">
                          {d.perShare.toFixed(2)} EGP
                        </td>
                        <td className="px-4 py-2.5 font-mono text-xs">{d.recordDate}</td>
                        <td className="px-4 py-2.5 text-xs">{d.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </SectionCard>

          <div className="space-y-6">
            <SectionCard title={tr('Ownership structure', 'هيكل الملكية')}>
              <div className="space-y-3 p-5">
                {[
                  [tr('Free float', 'الأسهم حرة التداول'), intel.ownership.freeFloat],
                  [tr('Institutional', 'المؤسسات'), intel.ownership.institutional],
                  [tr('Foreign', 'الأجانب'), intel.ownership.foreign],
                  [tr('Management', 'الإدارة'), intel.ownership.management],
                ].map(([label, pct]) => (
                  <div key={label as string}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-muted-foreground">{label as string}</span>
                      <span className="font-mono font-semibold">{pct as number}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${Math.min(100, pct as number)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title={tr('Major shareholders', 'كبار المساهمين')}>
              <div className="divide-y divide-border">
                {intel.shareholders.map((sh) => (
                  <div key={sh.name} className="flex items-center justify-between px-4 py-3 text-sm">
                    <div>
                      <div className="font-medium">{sh.name}</div>
                      <div className="text-xs text-muted-foreground">As of {sh.asOf}</div>
                    </div>
                    <div className="text-end font-mono">
                      <div className="font-semibold">{sh.pct}%</div>
                      <div className="text-xs text-muted-foreground">
                        {fmt.money(sh.shares)}M sh
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      )}

      {tab === 'disclosures' && (
        <SectionCard
          title={tr('Disclosure timeline', 'الجدول الزمني للإفصاحات')}
          subtitle={`${intel.disclosures.length} ${tr('records', 'سجل')}`}
        >
          <div className="divide-y divide-border">
            {intel.disclosures.map((d) => (
              <Link
                key={d.id}
                to={`/disclosures/${d.id}`}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-secondary/50"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      {isAr ? DISCLOSURE_CATEGORY_AR[d.category] : d.category}
                    </span>
                    <span className="font-mono" dir="ltr">
                      {d.date} · {d.time}
                    </span>
                  </div>
                  <div className="mt-1.5 font-medium">{isAr ? d.titleAr : d.title}</div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {isAr ? d.summaryAr : d.summary}
                  </p>
                </div>
                <FileText className="size-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </SectionCard>
      )}

      {tab === 'peers' && (
        <SectionCard
          title={tr('Peer comparison', 'مقارنة النظراء')}
          subtitle={tr(
            `Up to 4 companies against the ${company.sector} sector benchmark`,
            `حتى 4 شركات مقابل متوسط قطاع ${company.sectorAr}`
          )}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-start">{tr('Company', 'الشركة')}</th>
                  <th className="px-4 py-3 text-end">{tr('Price', 'السعر')}</th>
                  <th className="px-4 py-3 text-end">P/E</th>
                  <th className="px-4 py-3 text-end">P/B</th>
                  <th className="px-4 py-3 text-end">ROE</th>
                  <th className="px-4 py-3 text-end">{tr('Rev Growth', 'نمو الإيرادات')}</th>
                  <th className="px-4 py-3 text-end">{tr('Dividend', 'التوزيعات')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {peerCompanies.map((p) => (
                  <tr
                    key={p.ticker}
                    onClick={() => navigate(`/stocks/${p.ticker}`)}
                    className={`cursor-pointer hover:bg-secondary/50 ${
                      p.ticker === company.ticker ? 'bg-primary/5 font-semibold' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div>{isAr ? p.nameAr : p.name}</div>
                      <div className="font-mono text-xs text-muted-foreground">{p.ticker}</div>
                    </td>
                    <td className="px-4 text-end font-mono">{p.price.toFixed(2)}</td>
                    <td className="px-4 text-end font-mono">{p.pe}x</td>
                    <td className="px-4 text-end font-mono">{p.pb}x</td>
                    <td className="px-4 text-end font-mono">{p.roe}%</td>
                    <td className="px-4 text-end font-mono">{fmt.pct(p.revenueGrowth)}</td>
                    <td className="px-4 text-end font-mono">{p.dividend}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      )}
    </div>
  )
}
