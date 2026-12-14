import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Plus, Shield, Trash2 } from 'lucide-react'
import { Button, Input, PageHeader, SectionCard } from '@/components/ui/Primitives'
import { MACRO_SCENARIOS, simulateStockImpacts } from '@/data/macro-simulator'
import { COMPANIES, getCompany } from '@/data/market'
import { isUsdHedge } from '@/data/usd-radar'
import {
  computePortfolioMetrics,
  getPortfolioHoldings,
  savePortfolioHoldings,
  type PortfolioHolding,
} from '@/lib/labs-store'
import { useThemeLang } from '@/lib/theme-lang'

const PIE_COLORS = ['#10b981', '#d4af37', '#7c9cff', '#f59e0b', '#fb5774', '#38bdf8']

export function PortfolioPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const [holdings, setHoldings] = useState<PortfolioHolding[]>(() => getPortfolioHoldings())
  const [newTicker, setNewTicker] = useState('FWRY')
  const [newShares, setNewShares] = useState('500')
  const [newAvgCost, setNewAvgCost] = useState('18.50')
  const [stressId, setStressId] = useState(MACRO_SCENARIOS[4].id) // Dollar surge

  const persist = (next: PortfolioHolding[]) => {
    setHoldings(next)
    savePortfolioHoldings(next)
  }

  const addHolding = (e: React.FormEvent) => {
    e.preventDefault()
    const shares = Number(newShares)
    const averageCost = Number(newAvgCost)
    if (!Number.isFinite(shares) || shares <= 0 || !Number.isFinite(averageCost) || averageCost <= 0)
      return
    const entry: PortfolioHolding = {
      id: `pos-${Date.now()}`,
      ticker: newTicker,
      shares,
      averageCost,
      purchaseDate: '2026-12-10',
    }
    persist([entry, ...holdings])
  }

  const removeHolding = (id: string) => {
    persist(holdings.filter((h) => h.id !== id))
  }

  const metrics = useMemo(
    () =>
      computePortfolioMetrics(
        holdings,
        (ticker) => {
          const c = getCompany(ticker)
          return c ? { price: c.price, changePct: c.change, dividend: c.dividend } : undefined
        },
        isUsdHedge
      ),
    [holdings]
  )

  const sectorMix = useMemo(() => {
    const map = new Map<string, number>()
    for (const h of holdings) {
      const c = getCompany(h.ticker)
      if (!c) continue
      const label = isAr ? c.sectorAr : c.sector
      map.set(label, (map.get(label) ?? 0) + h.shares * c.price)
    }
    return [...map.entries()].map(([name, value]) => ({
      name,
      value: Math.round(value),
    }))
  }, [holdings, isAr])

  const stressResult = useMemo(() => {
    const preset = MACRO_SCENARIOS.find((s) => s.id === stressId) ?? MACRO_SCENARIOS[0]
    const impacts = simulateStockImpacts(preset.drivers)
    let projectedVal = 0
    for (const h of holdings) {
      const c = getCompany(h.ticker)
      const imp = impacts.find((x) => x.company.ticker === h.ticker)?.impact ?? 0
      if (c) projectedVal += h.shares * c.price * (1 + imp / 100)
    }
    const delta = projectedVal - metrics.currentValueEGP
    const pct = metrics.currentValueEGP > 0 ? (delta / metrics.currentValueEGP) * 100 : 0
    return { preset, projectedVal, delta, pct }
  }, [holdings, stressId, metrics.currentValueEGP])

  const fmtEgp = (v: number) =>
    v.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={tr('HYPOTHETICAL PORTFOLIO', 'محفظة افتراضية')}
        title={tr('Portfolio lab', 'مختبر المحفظة')}
        description={tr(
          'Track EGX positions locally in your browser, measure your USD macro shield ratio, inspect sector concentration, and stress-test macro scenarios.',
          'تابع مراكزك في البورصة المصرية محلياً على متصفحك، وقس نسبة التحوط الدولاري وتوزيع القطاعات واختبر ضغوط السيناريوهات الكلية.'
        )}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs text-muted-foreground">
            {tr('Current value (EGP)', 'القيمة الحالية (جنيه)')}
          </div>
          <div dir="ltr" className="mt-2 font-mono text-2xl font-semibold">
            {fmtEgp(metrics.currentValueEGP)}
          </div>
          <div dir="ltr" className="mt-1 font-mono text-xs text-muted-foreground">
            {tr('Cost', 'التكلفة')}: {fmtEgp(metrics.totalCostEGP)} EGP
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs text-muted-foreground">
            {tr('Unrealized P&L', 'الربح / الخسارة غير المحققة')}
          </div>
          <div
            dir="ltr"
            className={`mt-2 font-mono text-2xl font-semibold ${
              metrics.unrealizedPnLEGP >= 0 ? 'text-positive' : 'text-negative'
            }`}
          >
            {metrics.unrealizedPnLEGP >= 0 ? '+' : ''}
            {fmtEgp(metrics.unrealizedPnLEGP)}
          </div>
          <div
            dir="ltr"
            className={`mt-1 font-mono text-xs ${
              metrics.unrealizedPnLPct >= 0 ? 'text-positive' : 'text-negative'
            }`}
          >
            {metrics.unrealizedPnLPct >= 0 ? '+' : ''}
            {metrics.unrealizedPnLPct.toFixed(2)}%
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Shield className="size-3.5 text-positive" />
            {tr('USD macro shield score', 'درجة التحوط الدولاري')}
          </div>
          <div dir="ltr" className="mt-2 font-mono text-2xl font-semibold text-positive">
            {metrics.macroShieldScore}%
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {tr('Share in USD-export hedgers', 'النسبة في أسهم التحوط التصديري')}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-xs text-muted-foreground">
            {tr('Est. dividend yield', 'عائد التوزيعات التقديري')}
          </div>
          <div dir="ltr" className="mt-2 font-mono text-2xl font-semibold text-primary">
            {metrics.dividendYieldEst.toFixed(2)}%
          </div>
          <div dir="ltr" className="mt-1 font-mono text-xs text-muted-foreground">
            {tr('Daily P&L', 'التغير اليومي')}: {metrics.dailyPnLEGP >= 0 ? '+' : ''}
            {fmtEgp(metrics.dailyPnLEGP)} EGP
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <SectionCard
          title={tr('Positions ledger', 'سجل المراكز')}
          subtitle={tr('Saved locally in this browser', 'محفوظ محلياً في هذا المتصفح')}
        >
          <form
            onSubmit={addHolding}
            className="grid gap-2 border-b border-border bg-secondary/30 p-4 sm:grid-cols-4"
          >
            <select
              value={newTicker}
              onChange={(e) => {
                const tk = e.target.value
                setNewTicker(tk)
                const c = getCompany(tk)
                if (c) setNewAvgCost(c.price.toFixed(2))
              }}
              className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            >
              {COMPANIES.map((c) => (
                <option key={c.ticker} value={c.ticker}>
                  {c.ticker} ({c.price.toFixed(2)})
                </option>
              ))}
            </select>
            <Input
              type="number"
              min="1"
              step="1"
              value={newShares}
              onChange={(e) => setNewShares(e.target.value)}
              placeholder={tr('Shares', 'الأسهم')}
            />
            <Input
              type="number"
              min="0.01"
              step="0.01"
              value={newAvgCost}
              onChange={(e) => setNewAvgCost(e.target.value)}
              placeholder={tr('Avg cost (EGP)', 'متوسط التكلفة')}
            />
            <Button type="submit">
              <Plus className="size-4" />
              {tr('Add position', 'إضافة مركز')}
            </Button>
          </form>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm">
              <thead className="border-b border-border bg-secondary/40 text-xs text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5 text-start">{tr('Stock', 'السهم')}</th>
                  <th className="px-4 py-2.5 text-end">{tr('Shares', 'الأسهم')}</th>
                  <th className="px-4 py-2.5 text-end">{tr('Avg cost', 'التكلفة')}</th>
                  <th className="px-4 py-2.5 text-end">{tr('Value (EGP)', 'القيمة')}</th>
                  <th className="px-4 py-2.5 text-end">{tr('P&L', 'العائد')}</th>
                  <th className="px-3 py-2.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {holdings.map((h) => {
                  const c = getCompany(h.ticker)
                  const price = c?.price ?? h.averageCost
                  const value = h.shares * price
                  const cost = h.shares * h.averageCost
                  const pnl = value - cost
                  const pct = cost > 0 ? (pnl / cost) * 100 : 0
                  return (
                    <tr key={h.id}>
                      <td className="px-4 py-3">
                        <Link
                          to={`/stocks/${h.ticker}`}
                          className="font-mono font-bold text-primary hover:underline"
                        >
                          {h.ticker}
                        </Link>
                        <div className="text-xs text-muted-foreground">
                          {c ? (isAr ? c.nameAr : c.name) : h.ticker}
                        </div>
                      </td>
                      <td className="px-4 text-end font-mono">{h.shares}</td>
                      <td className="px-4 text-end font-mono">{h.averageCost.toFixed(2)}</td>
                      <td className="px-4 text-end font-mono">{fmtEgp(value)}</td>
                      <td
                        dir="ltr"
                        className={`px-4 text-end font-mono text-xs font-semibold ${
                          pnl >= 0 ? 'text-positive' : 'text-negative'
                        }`}
                      >
                        {pnl >= 0 ? '+' : ''}
                        {pct.toFixed(1)}%
                      </td>
                      <td className="px-3 text-end">
                        <button
                          type="button"
                          onClick={() => removeHolding(h.id)}
                          className="text-muted-foreground hover:text-negative"
                          aria-label={tr('Remove position', 'حذف المركز')}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title={tr('Sector exposure', 'التعرض القطاعي')}>
            <div className="h-56 p-4" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sectorMix}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {sectorMix.map((entry, idx) => (
                      <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard
            title={tr('Portfolio macro stress test', 'اختبار ضغط المحفظة')}
            subtitle={tr('Indicative scenario impact on your holdings', 'الأثر الاسترشادي للسيناريو على محفظتك')}
          >
            <div className="space-y-4 p-4">
              <div className="flex flex-wrap gap-1.5">
                {MACRO_SCENARIOS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStressId(s.id)}
                    className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                      stressId === s.id
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {isAr ? s.nameAr : s.name}
                  </button>
                ))}
              </div>
              <div className="rounded-lg border border-border bg-secondary/40 p-4">
                <div className="text-xs text-muted-foreground">
                  {tr('Projected portfolio value', 'القيمة المقدّرة للمحفظة')}
                </div>
                <div dir="ltr" className="mt-1 font-mono text-2xl font-semibold">
                  {fmtEgp(stressResult.projectedVal)} EGP
                </div>
                <div
                  dir="ltr"
                  className={`mt-1 font-mono text-sm font-semibold ${
                    stressResult.delta >= 0 ? 'text-positive' : 'text-negative'
                  }`}
                >
                  {stressResult.delta >= 0 ? '+' : ''}
                  {fmtEgp(stressResult.delta)} EGP ({stressResult.pct >= 0 ? '+' : ''}
                  {stressResult.pct.toFixed(2)}%)
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
