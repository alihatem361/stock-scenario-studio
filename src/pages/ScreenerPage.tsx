import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RotateCcw, SearchX } from 'lucide-react'
import { Button, Input, PageHeader, SectionCard } from '@/components/ui/Primitives'
import { COMPANIES, type Company } from '@/data/market'
import { useThemeLang } from '@/lib/theme-lang'

type MetricKey = 'pe' | 'pb' | 'roe' | 'revenueGrowth' | 'dividend' | 'debtEquity' | 'rsi'

interface CriterionDef {
  key: MetricKey
  label: string
  labelAr: string
  min: number
  max: number
  step: number
  unit: string
}

const CRITERIA: CriterionDef[] = [
  { key: 'pe', label: 'P/E ratio', labelAr: 'مكرر الربحية', min: 0, max: 40, step: 0.5, unit: 'x' },
  { key: 'pb', label: 'P/B ratio', labelAr: 'القيمة الدفترية', min: 0, max: 10, step: 0.1, unit: 'x' },
  { key: 'roe', label: 'ROE', labelAr: 'العائد على حقوق الملكية', min: 0, max: 45, step: 1, unit: '%' },
  { key: 'revenueGrowth', label: 'Rev growth', labelAr: 'نمو الإيرادات', min: -15, max: 50, step: 1, unit: '%' },
  { key: 'dividend', label: 'Dividend yield', labelAr: 'عائد التوزيعات', min: 0, max: 12, step: 0.5, unit: '%' },
  { key: 'debtEquity', label: 'Debt / equity', labelAr: 'الدين / الملكية', min: 0, max: 2, step: 0.05, unit: 'x' },
  { key: 'rsi', label: 'RSI (14)', labelAr: 'مؤشر القوة النسبية', min: 20, max: 90, step: 1, unit: '' },
]

type Ranges = Record<MetricKey, { min: number; max: number }>

function defaultRanges(): Ranges {
  return Object.fromEntries(CRITERIA.map((c) => [c.key, { min: c.min, max: c.max }])) as Ranges
}

interface Preset {
  key: string
  label: string
  labelAr: string
  description: string
  overrides: Partial<Ranges>
}

const PRESETS: Preset[] = [
  { key: 'custom', label: 'All companies', labelAr: 'كل الشركات', description: 'Reset all bounds', overrides: {} },
  {
    key: 'value',
    label: 'Deep value',
    labelAr: 'قيمة منخفضة',
    description: 'P/E ≤ 9x & ROE ≥ 20%',
    overrides: { pe: { min: 0, max: 9 }, roe: { min: 20, max: 45 } },
  },
  {
    key: 'income',
    label: 'High dividends',
    labelAr: 'توزيعات مرتفعة',
    description: 'Dividend yield ≥ 5% & D/E ≤ 0.6',
    overrides: { dividend: { min: 5, max: 12 }, debtEquity: { min: 0, max: 0.6 } },
  },
  {
    key: 'growth',
    label: 'High growth',
    labelAr: 'نمو مرتفع',
    description: 'Revenue growth ≥ 22% & ROE ≥ 20%',
    overrides: { revenueGrowth: { min: 22, max: 50 }, roe: { min: 20, max: 45 } },
  },
  {
    key: 'fortress',
    label: 'Low leverage',
    labelAr: 'ديون منخفضة',
    description: 'Debt/Equity ≤ 0.35 & ROE ≥ 22%',
    overrides: { debtEquity: { min: 0, max: 0.35 }, roe: { min: 22, max: 45 } },
  },
]

export function ScreenerPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const navigate = useNavigate()
  const [presetKey, setPresetKey] = useState('custom')
  const [ranges, setRanges] = useState<Ranges>(() => defaultRanges())

  const applyPreset = (key: string) => {
    setPresetKey(key)
    const base = defaultRanges()
    const p = PRESETS.find((x) => x.key === key)
    if (p) {
      setRanges({ ...base, ...p.overrides })
    } else {
      setRanges(base)
    }
  }

  const updateBound = (key: MetricKey, side: 'min' | 'max', value: number) => {
    setPresetKey('custom')
    setRanges((prev) => ({
      ...prev,
      [key]: { ...prev[key], [side]: Number.isFinite(value) ? value : prev[key][side] },
    }))
  }

  const matches = useMemo(() => {
    return COMPANIES.filter((c: Company) =>
      CRITERIA.every((def) => {
        const val = c[def.key]
        const bound = ranges[def.key]
        return val >= bound.min && val <= bound.max
      })
    )
  }, [ranges])

  return (
    <>
      <PageHeader
        eyebrow={tr('MULTI-FACTOR ENGINE', 'محرك متعدد العوامل')}
        title={tr('Stock screener', 'فاحص الأسهم')}
        description={tr(
          'Filter the 13 selected EGX companies across valuation, profitability, growth, dividends, leverage, and momentum.',
          'صفِّ الشركات الـ 13 المختارة في البورصة المصرية وفق التقييم والربحية والنمو والتوزيعات والرفع المالي والزخم.'
        )}
      />

      <div className="grid gap-6 xl:grid-cols-[310px_minmax(0,1fr)]">
        <SectionCard
          title={tr('Criteria', 'المعايير')}
          subtitle={tr('Adjust minimum and maximum bounds', 'عدّل الحد الأدنى والأقصى')}
        >
          <div className="space-y-4 p-4">
            {CRITERIA.map((def) => {
              const r = ranges[def.key]
              return (
                <div key={def.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{isAr ? def.labelAr : def.label}</span>
                    <span dir="ltr" className="font-mono text-muted-foreground">
                      {r.min}
                      {def.unit} – {r.max}
                      {def.unit}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={r.min}
                      min={def.min}
                      max={r.max}
                      step={def.step}
                      onChange={(e) => updateBound(def.key, 'min', Number(e.target.value))}
                      className="h-8 font-mono text-xs"
                      aria-label={`${def.label} minimum`}
                    />
                    <span className="text-xs text-muted-foreground">–</span>
                    <Input
                      type="number"
                      value={r.max}
                      min={r.min}
                      max={def.max}
                      step={def.step}
                      onChange={(e) => updateBound(def.key, 'max', Number(e.target.value))}
                      className="h-8 font-mono text-xs"
                      aria-label={`${def.label} maximum`}
                    />
                  </div>
                </div>
              )
            })}

            <Button variant="outline" className="w-full" onClick={() => applyPreset('custom')}>
              <RotateCcw className="size-3.5" />
              {tr('Reset filters', 'إعادة تعيين')}
            </Button>
          </div>
        </SectionCard>

        <div>
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {PRESETS.map((p) => (
              <Button
                key={p.key}
                size="sm"
                variant={presetKey === p.key ? 'default' : 'outline'}
                title={p.description}
                onClick={() => applyPreset(p.key)}
                className="whitespace-nowrap"
              >
                {isAr ? p.labelAr : p.label}
              </Button>
            ))}
          </div>

          <SectionCard
            title={`${matches.length} ${tr('matches', 'نتيجة مطابقة')}`}
            subtitle={tr('Updates live as criteria change', 'تحديث مباشر مع كل تغيير في المعايير')}
          >
            {matches.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-sm">
                  <thead className="border-b border-border bg-secondary/40 text-[10px] uppercase text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 text-start">{tr('Company', 'الشركة')}</th>
                      {(['pe', 'pb', 'roe', 'revenueGrowth', 'dividend', 'rsi'] as const).map(
                        (k) => {
                          const def = CRITERIA.find((x) => x.key === k)!
                          return (
                            <th key={k} className="px-4 py-3 text-end">
                              {isAr ? def.labelAr : def.label}
                            </th>
                          )
                        }
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {matches.map((c) => (
                      <tr
                        key={c.ticker}
                        onClick={() => navigate(`/stocks/${c.ticker}`)}
                        className="cursor-pointer border-b border-border last:border-b-0 hover:bg-secondary/50"
                      >
                        <td className="px-4 py-3">
                          <div className="font-medium">{isAr ? c.nameAr : c.name}</div>
                          <div className="text-xs text-muted-foreground">
                            <span className="font-mono">{c.ticker}</span> ·{' '}
                            {isAr ? c.sectorAr : c.sector}
                          </div>
                        </td>
                        <td className="px-4 text-end font-mono">{c.pe}x</td>
                        <td className="px-4 text-end font-mono">{c.pb}x</td>
                        <td className="px-4 text-end font-mono">{c.roe}%</td>
                        <td className="px-4 text-end font-mono">{c.revenueGrowth}%</td>
                        <td className="px-4 text-end font-mono">{c.dividend}%</td>
                        <td className="px-4 text-end font-mono">{c.rsi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center">
                <SearchX className="mx-auto mb-3 size-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  {tr(
                    'No companies match these criteria in the sample universe.',
                    'لا توجد شركات مطابقة لهذه المعايير في نطاق البيانات التوضيحي.'
                  )}
                </p>
              </div>
            )}
          </SectionCard>
        </div>
      </div>
    </>
  )
}
