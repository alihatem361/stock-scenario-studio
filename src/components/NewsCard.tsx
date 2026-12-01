import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bot,
  Clock,
  ExternalLink,
  Gauge,
  Minus,
  Newspaper,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import type { NewsClassification, NewsItem } from '@/data/news'
import { useThemeLang } from '@/lib/theme-lang'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/)
  if (!m) return iso
  const [, y, mo, d, hh, mm] = m
  const base = `${d} ${MONTHS[Number(mo) - 1] ?? mo} ${y}`
  return hh ? `${base}, ${hh}:${mm}` : base
}

export function buildAiNewsUrl(news: NewsItem): string {
  const params = new URLSearchParams()
  params.set('context', news.id)
  const cleanTicker = news.ticker.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)
  if (cleanTicker && cleanTicker !== 'MACRO') {
    params.set('ticker', cleanTicker)
  }
  const topic = news.topics.includes('fx')
    ? 'fx'
    : news.topics.includes('earnings')
      ? 'earnings'
      : 'general'
  params.set('topic', topic)
  return `/ai?${params.toString()}`
}

export function NewsCard({ news, compact = false }: { news: NewsItem; compact?: boolean }) {
  const { lang, t, tr } = useThemeLang()
  const isAr = lang === 'ar'

  const sentimentMap = {
    bullish: {
      label: tr('Bullish', 'إيجابي'),
      cls: 'bg-positive/10 text-positive border-positive/30',
      Icon: TrendingUp,
    },
    bearish: {
      label: tr('Bearish', 'سلبي'),
      cls: 'bg-negative/10 text-negative border-negative/30',
      Icon: TrendingDown,
    },
    neutral: {
      label: tr('Neutral', 'محايد'),
      cls: 'bg-muted text-muted-foreground border-border',
      Icon: Minus,
    },
  }[news.sentiment]

  const impactMap = {
    high: {
      label: tr('High Impact', 'أثر مرتفع'),
      cls: 'border-warning/40 text-warning bg-warning/10',
    },
    medium: {
      label: tr('Medium Impact', 'أثر متوسط'),
      cls: 'border-primary/40 text-primary bg-primary/10',
    },
    low: {
      label: tr('Low Impact', 'أثر طفيف'),
      cls: 'border-border text-muted-foreground bg-secondary/50',
    },
  }[news.impact]

  const classMeta: Record<
    NewsClassification,
    { label: string; cls: string; Icon: typeof Newspaper }
  > = {
    official_disclosure: {
      label: tr('Official Verified Disclosure', 'إفصاح رسمي موثق'),
      cls: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-sky-500/20 dark:text-sky-400',
      Icon: ShieldCheck,
    },
    macro_estimate: {
      label: tr('Macro estimate', 'تقدير كلي'),
      cls: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:border-amber-500/20 dark:text-amber-400',
      Icon: Gauge,
    },
    market_news: {
      label: tr('Market news', 'خبر سوق'),
      cls: 'border-border bg-secondary text-secondary-foreground',
      Icon: Newspaper,
    },
  }

  const clsInfo = classMeta[news.classification]
  const ClassIcon = clsInfo.Icon
  const SentimentIcon = sentimentMap.Icon
  const isMacro = news.ticker.toUpperCase() === 'MACRO'
  const factLabel =
    news.classification === 'official_disclosure' && !news.sample
      ? t('verifiedFact')
      : tr('Fact', 'الواقعة')

  return (
    <div className="group relative flex flex-col justify-between rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-sm">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-b border-border pb-3">
          <span
            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-semibold ${clsInfo.cls}`}
          >
            <ClassIcon className="size-3" />
            {clsInfo.label}
          </span>
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 text-[11px] text-muted-foreground">
            <span className="font-medium">
              {isAr ? news.provenance.name : news.provenance.nameEn}
            </span>
            <span dir="ltr" className="whitespace-nowrap font-mono">
              {formatDate(news.provenance.sourceDate)}
            </span>
          </div>
        </div>

        {news.sample && (
          <div className="mb-3 inline-flex items-center rounded border border-warning/40 bg-warning/10 px-2 py-0.5 text-[10px] font-semibold text-warning">
            {tr('Illustrative sample item', 'عنصر توضيحي')}
          </div>
        )}

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {isMacro ? (
              <span className="inline-flex items-center rounded-md border border-border bg-secondary/80 px-2.5 py-1 font-mono text-xs font-semibold text-muted-foreground">
                MACRO
              </span>
            ) : (
              <Link
                to={`/stocks/${news.ticker}`}
                className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                title={tr('View company page', 'عرض صفحة السهم')}
              >
                <span>[{news.ticker}]</span>
                <ExternalLink className="size-3 opacity-70" />
              </Link>
            )}
            <span className="text-xs font-medium text-muted-foreground">
              {isAr ? news.companyNameAr : news.companyName}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${impactMap.cls}`}
            >
              {impactMap.label}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${sentimentMap.cls}`}
            >
              <SentimentIcon className="size-3" />
              <span>{sentimentMap.label}</span>
            </span>
          </div>
        </div>

        <h3 className="text-sm font-semibold leading-snug md:text-base">
          {isAr ? news.titleAr : news.title}
        </h3>

        {!compact && (
          <div className="mt-3 border-s-2 border-sky-500 ps-3">
            <div className="mb-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-400">
              {factLabel}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground md:text-sm">
              {isAr ? news.tiers.factTextAr : news.tiers.factText}
            </p>
          </div>
        )}

        <div className="mt-3.5 rounded-md border border-border bg-secondary/40 p-3 text-start">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-ai">
            <Sparkles className="size-3.5" />
            <span>
              {tr('AI Financial Impact Analysis', 'تحليل الذكاء الاصطناعي للأثر المالي')}
            </span>
          </div>
          <p className="text-xs font-medium leading-relaxed text-foreground/90">
            {isAr ? news.tiers.analyticalImpactAr : news.tiers.analyticalImpact}
          </p>
        </div>

        <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
          {tr(
            'Indicative data for financial analysis purposes; not a direct investment recommendation.',
            'بيانات استرشادية لغايات التحليل المالي ولا تعد توصية استثمارية مباشرة.'
          )}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-3">
          <Link
            to={buildAiNewsUrl(news)}
            className="inline-flex items-center gap-1 rounded border border-primary/40 px-2 py-1 font-semibold text-primary transition-colors hover:bg-primary/10"
          >
            <Bot className="size-3" />
            {tr(
              "⚡ Ask the agent: what does this mean for the stock's fair value?",
              '⚡ اسأل الوكيل: ما أثر هذا الخبر على السعر العادل للسهم؟'
            )}
          </Link>
        </div>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3" />
          <span>
            {news.readMinutes} {tr('min read', 'دقائق')}
          </span>
        </span>
      </div>
    </div>
  )
}

export function NewsFeedSection({ items }: { items: NewsItem[] }) {
  const { tr } = useThemeLang()
  const [filter, setFilter] = useState<'all' | 'official_disclosure' | 'macro_estimate'>('all')

  const tabs = [
    ['all', tr('All', 'الكل')],
    ['official_disclosure', tr('Official Disclosures', 'إفصاحات رسمية موثقة')],
    ['macro_estimate', tr('Macro Estimates', 'تحليلات وتقديرات كلية')],
  ] as const

  const filtered = filter === 'all' ? items : items.filter((n) => n.classification === filter)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            onClick={() => setFilter(id)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              filter === id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((n) => (
            <NewsCard key={n.id} news={n} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border p-8 text-center text-muted-foreground">
          <Newspaper className="mx-auto mb-3 size-10 opacity-40" />
          <p className="text-sm font-medium">
            {filter === 'official_disclosure'
              ? tr(
                  'No sourced official disclosures from 2 Nov 2026 yet',
                  'لا توجد إفصاحات رسمية موثقة بمصدرها منذ 2 نوفمبر 2026 بعد'
                )
              : filter === 'macro_estimate'
                ? tr('No macro estimates for this view yet', 'لا توجد تقديرات كلية لهذا العرض بعد')
                : tr('No specific news reported for this ticker yet', 'لا توجد أخبار مخصصة لهذا السهم حالياً')}
          </p>
        </div>
      )}
    </div>
  )
}
