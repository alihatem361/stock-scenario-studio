import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Building2, Search, Star } from 'lucide-react'
import {
  Button,
  ChangeBadge,
  Input,
  PageHeader,
  SectionCard,
  useWatchlist,
} from '@/components/ui/Primitives'
import { COMPANIES, SECTOR_SUMMARIES, type TrendDirection } from '@/data/market'
import { useThemeLang } from '@/lib/theme-lang'

export function StocksPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const navigate = useNavigate()
  const { has, toggle } = useWatchlist()
  const [query, setQuery] = useState('')
  const [sector, setSector] = useState('All')

  const q = query.trim().toLowerCase()
  const filtered = COMPANIES.filter(
    (c) =>
      (sector === 'All' || c.sector === sector) &&
      (!q ||
        `${c.name} ${c.nameAr} ${c.ticker} ${c.sector} ${c.sectorAr}`.toLowerCase().includes(q))
  )

  const trendLabel = (t: TrendDirection) =>
    isAr ? (t === 'Bullish' ? 'صاعد' : t === 'Bearish' ? 'هابط' : 'محايد') : t

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={tr('EGX SELECTED UNIVERSE · 13 LISTED COMPANIES', 'الأسهم المختارة بالبورصة المصرية · ١٣ شركة')}
        title={tr('EGX Stocks & Company Profiles', 'الأسهم وملفات الشركات المصرية')}
        description={tr(
          'Explore the 13 selected Egyptian Exchange (EGX) companies across 7 official EGX sectors, with full bilingual company profiles, financials, and technical analysis.',
          'استكشف الشركات الـ 13 المختارة في البورصة المصرية عبر 7 قطاعات رسمية، مع ملف تعريفي متكامل لكل شركة وقوائم مالية وتحليل فني.'
        )}
      />

      <SectionCard
        title={tr('Sector distribution summary', 'ملخص توزيع القطاعات')}
        subtitle={tr('7 official EGX sectors · Click any sector to filter', '7 قطاعات رسمية بالبورصة المصرية · اضغط على أي قطاع للتصفية')}
      >
        <div className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {SECTOR_SUMMARIES.map((sec) => {
            const active = sector === sec.name
            return (
              <button
                key={sec.name}
                type="button"
                onClick={() => setSector(active ? 'All' : sec.name)}
                className={`rounded-lg border p-3 text-start transition-colors ${
                  active
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-background/40 hover:border-primary/40 hover:bg-secondary/40'
                }`}
              >
                <div className="line-clamp-1 text-xs font-semibold">
                  {isAr ? sec.nameAr : sec.name}
                </div>
                <div className="mt-2 flex items-baseline justify-between font-mono text-xs">
                  <span className="text-foreground">
                    {sec.count} {sec.count === 1 ? tr('stock', 'سهم') : tr('stocks', 'أسهم')}
                  </span>
                  <span className="text-primary">{sec.sharePct.toFixed(1)}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${Math.min(100, sec.sharePct * 2.5)}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </SectionCard>

      <div className="flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr('Search by company, ticker or sector', 'ابحث بالاسم أو الرمز أو القطاع')}
            className="ps-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {[
            { name: 'All', label: tr('All sectors (13)', 'كل القطاعات (13)') },
            ...SECTOR_SUMMARIES.map((s) => ({
              name: s.name,
              label: `${isAr ? s.nameAr : s.name} (${s.count})`,
            })),
          ].map((item) => (
            <Button
              key={item.name}
              size="sm"
              className="whitespace-nowrap"
              variant={sector === item.name ? 'default' : 'outline'}
              onClick={() => setSector(item.name)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      <SectionCard
        title={`${filtered.length} ${tr('listed companies', 'شركة مدرجة')}`}
        subtitle={tr(
          'Click any row to open the full company profile, financial statements & macro radar',
          'اضغط على أي شركة لفتح الملف التعريفي الكامل والقوائم المالية ورادار الاقتصاد الكلي'
        )}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] text-sm">
            <thead className="border-b border-border bg-secondary/40 text-[10px] uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-start">#</th>
                <th className="px-4 py-3 text-start">{tr('Company & Sector', 'الشركة والقطاع')}</th>
                {[
                  tr('Price', 'السعر'),
                  tr('Day', 'اليوم'),
                  tr('Market cap', 'القيمة السوقية'),
                  tr('P/E', 'مكرر الربحية'),
                  tr('ROE', 'العائد على الملكية'),
                  tr('Trend', 'الاتجاه'),
                  tr('Profile', 'الملف'),
                ].map((col) => (
                  <th key={col} className="px-4 py-3 text-end">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.ticker}
                  onClick={() => navigate(`/stocks/${c.ticker}`)}
                  className="cursor-pointer border-b border-border hover:bg-secondary/50"
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{c.rank}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label={tr('Toggle watchlist', 'تبديل المتابعة')}
                        onClick={(e) => {
                          e.stopPropagation()
                          toggle(c.ticker)
                        }}
                        className="text-muted-foreground hover:text-primary"
                      >
                        <Star
                          className={`size-4 ${has(c.ticker) ? 'fill-primary text-primary' : ''}`}
                        />
                      </button>
                      <div>
                        <div className="font-medium">{isAr ? c.nameAr : c.name}</div>
                        <div className="text-xs text-muted-foreground">
                          <span className="font-mono font-semibold text-primary">{c.ticker}</span> ·{' '}
                          {isAr ? c.sectorAr : c.sector}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 text-end font-mono">{c.price.toFixed(2)}</td>
                  <td className="px-4 text-end">
                    <ChangeBadge value={c.change} />
                  </td>
                  <td className="px-4 text-end font-mono" dir="ltr">
                    EGP {c.marketCap}B
                  </td>
                  <td className="px-4 text-end font-mono">{c.pe}x</td>
                  <td className="px-4 text-end font-mono">{c.roe}%</td>
                  <td className="px-4 text-end">{trendLabel(c.trend)}</td>
                  <td className="px-4 text-end">
                    <Link
                      to={`/stocks/${c.ticker}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Building2 className="size-3" />
                      {tr('Profile', 'الملف')}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  )
}
