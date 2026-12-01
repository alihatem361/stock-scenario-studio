import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Plus, X } from 'lucide-react'
import { ChangeBadge, PageHeader, SectionCard } from '@/components/ui/Primitives'
import { COMPANIES } from '@/data/market'
import { useThemeLang } from '@/lib/theme-lang'

const COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)']

export function ComparePage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const [selected, setSelected] = useState<string[]>(['COMI', 'SWDY', 'TMGH'])
  const [picker, setPicker] = useState('EAST')

  const stocks = selected
    .map((t) => COMPANIES.find((c) => c.ticker === t))
    .filter((c): c is NonNullable<typeof c> => !!c)

  const addTicker = (tk: string) => {
    if (selected.includes(tk) || selected.length >= 4) return
    setSelected((prev) => [...prev, tk])
  }

  const removeTicker = (tk: string) => {
    if (selected.length <= 2) return
    setSelected((prev) => prev.filter((x) => x !== tk))
  }

  const chartData = [
    {
      metric: tr('ROE %', 'العائد %'),
      ...Object.fromEntries(stocks.map((s) => [s.ticker, s.roe])),
    },
    {
      metric: tr('Rev Growth %', 'نمو الإيرادات %'),
      ...Object.fromEntries(stocks.map((s) => [s.ticker, Math.max(0, s.revenueGrowth)])),
    },
    {
      metric: tr('P/E x', 'مكرر الربحية'),
      ...Object.fromEntries(stocks.map((s) => [s.ticker, s.pe])),
    },
    {
      metric: tr('Dividend %', 'التوزيعات %'),
      ...Object.fromEntries(stocks.map((s) => [s.ticker, s.dividend])),
    },
    {
      metric: tr('Match Score', 'نسبة التوافق'),
      ...Object.fromEntries(stocks.map((s) => [s.ticker, Math.round(s.match / 2)])),
    },
  ]

  const rows: {
    label: string
    render: (c: (typeof COMPANIES)[number]) => string
    best?: 'low' | 'high'
    val: (c: (typeof COMPANIES)[number]) => number
  }[] = [
    { label: tr('Price (EGP)', 'السعر (جنيه)'), render: (c) => c.price.toFixed(2), val: (c) => c.price },
    { label: tr('Market cap', 'القيمة السوقية'), render: (c) => `EGP ${c.marketCap}B`, best: 'high', val: (c) => c.marketCap },
    { label: 'P/E', render: (c) => `${c.pe}x`, best: 'low', val: (c) => c.pe },
    { label: 'P/B', render: (c) => `${c.pb}x`, best: 'low', val: (c) => c.pb },
    { label: 'ROE', render: (c) => `${c.roe}%`, best: 'high', val: (c) => c.roe },
    { label: 'ROA', render: (c) => `${c.roa}%`, best: 'high', val: (c) => c.roa },
    { label: tr('Revenue growth', 'نمو الإيرادات'), render: (c) => `${c.revenueGrowth}%`, best: 'high', val: (c) => c.revenueGrowth },
    { label: tr('EPS growth', 'نمو ربحية السهم'), render: (c) => `${c.epsGrowth}%`, best: 'high', val: (c) => c.epsGrowth },
    { label: tr('Dividend yield', 'عائد التوزيعات'), render: (c) => `${c.dividend}%`, best: 'high', val: (c) => c.dividend },
    { label: tr('Debt / equity', 'الدين / حقوق الملكية'), render: (c) => `${c.debtEquity}x`, best: 'low', val: (c) => c.debtEquity },
    { label: 'RSI (14)', render: (c) => `${c.rsi}`, val: (c) => c.rsi },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="RELATIVE INTELLIGENCE"
        title={tr('Company comparison', 'مقارنة الشركات')}
        description={tr(
          'Compare up to 4 EGX companies side by side across valuation multiples, return on capital, growth, dividends, and leverage.',
          'قارن حتى 4 شركات من البورصة المصرية جنباً إلى جنب عبر مضاعفات التقييم والعائد والنمو والتوزيعات والرفع المالي.'
        )}
      />

      <div className="flex flex-wrap items-center gap-2">
        {stocks.map((s) => (
          <div
            key={s.ticker}
            className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-3 py-1.5 text-sm"
          >
            <Link to={`/stocks/${s.ticker}`} className="font-mono font-bold text-primary hover:underline">
              {s.ticker}
            </Link>
            <span className="text-xs text-muted-foreground">{isAr ? s.nameAr : s.name}</span>
            {stocks.length > 2 && (
              <button
                type="button"
                onClick={() => removeTicker(s.ticker)}
                className="text-muted-foreground hover:text-foreground"
                aria-label={`Remove ${s.ticker}`}
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        ))}

        {stocks.length < 4 && (
          <div className="flex items-center gap-1.5">
            <select
              value={picker}
              onChange={(e) => setPicker(e.target.value)}
              className="h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              {COMPANIES.filter((c) => !selected.includes(c.ticker)).map((c) => (
                <option key={c.ticker} value={c.ticker}>
                  {c.ticker} — {isAr ? c.nameAr : c.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => addTicker(picker)}
              className="inline-flex h-9 items-center gap-1 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground hover:opacity-90"
            >
              <Plus className="size-3.5" />
              {tr('Add', 'إضافة')}
            </button>
          </div>
        )}
      </div>

      <SectionCard
        title={tr('Fundamental comparison', 'مقارنة الأساسيات')}
        subtitle={tr('Highlighted cells mark the strongest reading in the group', 'الخلايا المميزة تشير إلى القراءة الأفضل في المجموعة')}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-start">{tr('Metric', 'المؤشر')}</th>
                {stocks.map((s) => (
                  <th key={s.ticker} className="px-4 py-3 text-end">
                    <div className="font-mono font-bold text-foreground">{s.ticker}</div>
                    <div className="mt-0.5 flex justify-end">
                      <ChangeBadge value={s.change} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row) => {
                const values = stocks.map(row.val)
                const bestVal =
                  row.best === 'high'
                    ? Math.max(...values)
                    : row.best === 'low'
                      ? Math.min(...values)
                      : null
                return (
                  <tr key={row.label}>
                    <td className="px-4 py-2.5 font-medium">{row.label}</td>
                    {stocks.map((s) => {
                      const isBest = bestVal !== null && row.val(s) === bestVal
                      return (
                        <td
                          key={s.ticker}
                          dir="ltr"
                          className={`px-4 py-2.5 text-end font-mono ${
                            isBest ? 'font-bold text-positive' : ''
                          }`}
                        >
                          {row.render(s)}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard
        title={tr('Relative profile', 'الملف النسبي')}
        subtitle={tr('Visual comparison across core financial pillars', 'مقارنة بصرية لأهم المحاور المالية')}
      >
        <div className="h-72 p-4" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="metric" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
              <Tooltip
                contentStyle={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Legend />
              {stocks.map((s, idx) => (
                <Bar
                  key={s.ticker}
                  dataKey={s.ticker}
                  fill={COLORS[idx % COLORS.length]}
                  radius={[4, 4, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>
    </div>
  )
}
