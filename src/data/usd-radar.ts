export type FxClass = 'hedge' | 'neutral' | 'sensitive' | 'pending'
export type AgentStance = 'accumulate' | 'defensive' | 'cautious'

export interface UsdRadarRow {
  ticker: string
  fx: FxClass
  basis: 'supplied' | 'sector' | 'pending'
  note?: string
  noteAr?: string
  stance?: AgentStance
  staticPrice?: number
}

export const USD_RADAR_ROWS: UsdRadarRow[] = [
  { ticker: 'COMI', fx: 'neutral', basis: 'sector', stance: 'defensive' },
  {
    ticker: 'SWDY',
    fx: 'hedge',
    basis: 'supplied',
    note: '65% of revenue is exports in hard currency',
    noteAr: '65% من الإيرادات تصديرية بالعملة الصعبة',
    stance: 'accumulate',
  },
  {
    ticker: 'TMGH',
    fx: 'hedge',
    basis: 'supplied',
    note: 'USD inflows from regional presales',
    noteAr: 'تدفقات دولارية من المبيعات الإقليمية',
    stance: 'accumulate',
  },
  { ticker: 'FWRY', fx: 'neutral', basis: 'sector', stance: 'defensive' },
  { ticker: 'MFPC', fx: 'pending', basis: 'pending' },
  {
    ticker: 'ABUK',
    fx: 'hedge',
    basis: 'supplied',
    note: 'dollar export cash flows',
    noteAr: 'تدفقات تصديرية دولارية',
    stance: 'accumulate',
  },
  { ticker: 'EAST', fx: 'pending', basis: 'pending' },
  { ticker: 'ESRS', fx: 'pending', basis: 'pending', staticPrice: 40 },
]

export function isUsdHedge(ticker: string): boolean {
  const row = USD_RADAR_ROWS.find((r) => r.ticker === ticker.toUpperCase())
  return row?.fx === 'hedge'
}
