import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COMPANIES } from '@/data/market'
import { USD_RADAR_ROWS, type AgentStance, type FxClass } from '@/data/usd-radar'
import { useThemeLang } from '@/lib/theme-lang'
import { SectionCard } from './ui/Primitives'

const FX_BADGE_CLASS: Record<FxClass, string> = {
  hedge: 'border-positive/40 bg-positive/10 text-positive',
  neutral: 'border-warning/40 bg-warning/10 text-warning',
  sensitive: 'border-negative/40 bg-negative/10 text-negative',
  pending: 'border-border bg-secondary text-muted-foreground',
}

export function UsdRadarTable() {
  const { tr, lang } = useThemeLang()
  const navigate = useNavigate()
  const [filter, setFilter] = useState<'all' | 'hedge' | 'neutral' | 'sensitive'>('all')

  const fxLabels: Record<FxClass, string> = {
    hedge: tr(
      '🟢 Strong hedge (USD export revenue > 40%)',
      '🟢 تحوط ممتاز (إيراد تصديري دولاري > 40%)'
    ),
    neutral: tr(
      '🟡 Neutral (flexible local pricing)',
      '🟡 محايد (تسعير محلي مرن يمتص التضخم)'
    ),
    sensitive: tr(
      '🔴 Sensitive (USD-priced imported inputs)',
      '🔴 حساس (مدخلات إنتاج استيرادية بالدولار)'
    ),
    pending: '—',
  }

  const stanceLabels: Record<AgentStance, string> = {
    accumulate: tr('Accumulation profile', 'تجميع استثماري'),
    defensive: tr('Defensive balance', 'توازن دفاعي'),
    cautious: tr('Cautious watch', 'مراقبة حذرة'),
  }

  const rows = USD_RADAR_ROWS.map((row) => {
    const company =
      COMPANIES.find((c) => c.ticker === row.ticker) ??
      (row.staticPrice === undefined
        ? undefined
        : {
            name: row.ticker,
            nameAr: row.ticker,
            price: row.staticPrice,
            pe: undefined,
            debtEquity: undefined,
          })
    return { row, company }
  }).filter((item) => item.company && (filter === 'all' || item.row.fx === filter))

  return (
    <SectionCard
      title={tr('USD & debt sensitivity radar', 'رادار حساسية الدولار وخدمة الدين')}
      subtitle={tr(
        'Who gains from a weaker pound and who struggles under bank interest. Illustrative sample, descriptive, not a recommendation.',
        'من يكسب من تراجع الجنيه ومن يتعثر تحت فوائد البنوك. بيانات توضيحية ووصفية وليست توصية.'
      )}
    >
      <div className="flex flex-wrap gap-2 border-b border-border px-4 py-3" role="tablist">
        {(['all', 'hedge', 'neutral', 'sensitive'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={filter === tab}
            onClick={() => setFilter(tab)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              filter === tab
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab === 'all' ? tr('All', 'الكل') : fxLabels[tab].split(' (')[0]}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="border-b border-border bg-secondary/40 text-[10px] uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-start">{tr('Company', 'الشركة')}</th>
              <th className="px-4 py-3 text-end">{tr('Price · P/E', 'السعر · مكرر الربحية')}</th>
              <th className="px-4 py-3 text-start">
                {tr('FX hedge classification', 'تصنيف حساسية العملة')}
              </th>
              <th className="px-4 py-3 text-end">
                {tr('Debt / equity', 'الدين إلى حقوق الملكية')}
              </th>
              <th className="px-4 py-3 text-end">{tr('Interest coverage', 'تغطية الفوائد')}</th>
              <th className="px-4 py-3 text-start">
                {tr('Debt structure (EGP / FX)', 'هيكل الدين (جنيه / عملات)')}
              </th>
              <th className="px-4 py-3 text-start">{tr('Agent stance', 'حكم الوكيل')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ row, company }) => (
              <tr
                key={row.ticker}
                onClick={() => navigate(`/stocks/${row.ticker}`)}
                className="cursor-pointer border-b border-border hover:bg-secondary/50"
              >
                <td className="px-4 py-3">
                  <div className="font-medium">
                    {lang === 'ar' ? company!.nameAr : company!.name}
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">{row.ticker}</div>
                </td>
                <td className="whitespace-nowrap px-4 text-end font-mono" dir="ltr">
                  {company!.price.toFixed(2)} ·{' '}
                  {company!.pe === undefined ? '—' : `${company!.pe}x`}
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`inline-block rounded-md border px-2 py-0.5 text-xs ${FX_BADGE_CLASS[row.fx]}`}
                  >
                    {fxLabels[row.fx]}
                  </span>
                  {row.note && (
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {lang === 'ar' ? row.noteAr : row.note}
                    </div>
                  )}
                  {row.basis === 'sector' && (
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {tr('Indicative, by sector', 'استرشادي حسب القطاع')}
                    </div>
                  )}
                </td>
                <td className="px-4 text-end font-mono">{company!.debtEquity ?? '—'}</td>
                <td className="px-4 text-end text-xs text-muted-foreground">—</td>
                <td className="px-4 text-xs text-muted-foreground">—</td>
                <td className="px-4">
                  {row.stance ? (
                    <span className="rounded-md border border-border px-2 py-0.5 text-xs">
                      {stanceLabels[row.stance]}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-sm text-muted-foreground">
                  {tr('No companies in this class yet', 'لا توجد شركات في هذا التصنيف بعد')}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </SectionCard>
  )
}
