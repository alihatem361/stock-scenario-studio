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
  {
    ticker: 'ORAS',
    fx: 'hedge',
    basis: 'supplied',
    note: 'USD consolidated reporting, US projects & USD dividends',
    noteAr: 'قوائم مالية وتوزيعات بالدولار ومشروعات كبرى في أمريكا والخليج',
    stance: 'accumulate',
  },
  {
    ticker: 'ABUK',
    fx: 'hedge',
    basis: 'supplied',
    note: 'Dollar export cash flows from urea & fertilizers',
    noteAr: 'تدفقات تصديرية دولارية من اليوريا والأسمدة',
    stance: 'accumulate',
  },
  {
    ticker: 'MFPC',
    fx: 'hedge',
    basis: 'supplied',
    note: 'Free-zone USD urea export revenues',
    noteAr: 'إيرادات تصديرية دولارية من المنطقة الحرة بدمياط',
    stance: 'accumulate',
  },
  {
    ticker: 'TMGH',
    fx: 'hedge',
    basis: 'supplied',
    note: 'USD inflows from luxury hospitality & regional presales',
    noteAr: 'تدفقات دولارية من الفنادق والمبيعات الإقليمية',
    stance: 'accumulate',
  },
  {
    ticker: 'HRHO',
    fx: 'hedge',
    basis: 'supplied',
    note: 'Regional GCC investment banking & brokerage fees in FX',
    noteAr: 'رسوم بنوك استثمار وسمسرة إقليمية في الخليج بالعملة الأجنبية',
    stance: 'accumulate',
  },
  { ticker: 'COMI', fx: 'neutral', basis: 'sector', stance: 'defensive' },
  { ticker: 'ADIB', fx: 'neutral', basis: 'sector', stance: 'defensive' },
  { ticker: 'FWRY', fx: 'neutral', basis: 'sector', stance: 'defensive' },
  { ticker: 'EFIH', fx: 'neutral', basis: 'sector', stance: 'defensive' },
  {
    ticker: 'EFID',
    fx: 'neutral',
    basis: 'supplied',
    note: 'Fast pricing pass-through offsets imported snack inputs',
    noteAr: 'مرونة تسعيرية سريعة تعوض تكاليف المدخلات المستوردة',
    stance: 'defensive',
  },
  {
    ticker: 'ETEL',
    fx: 'sensitive',
    basis: 'supplied',
    note: 'FX-denominated capex & debt vs subsea cable inflows',
    noteAr: 'ديون ونفقات رأسمالية بالعملة الأجنبية مقابل إيرادات الكابلات البحرية',
    stance: 'cautious',
  },
  {
    ticker: 'CCAP',
    fx: 'sensitive',
    basis: 'supplied',
    note: 'High consolidated leverage alongside ERC USD refining margins',
    noteAr: 'رفع مالي مجمع مرتفع إلى جانب هوامش تكرير ERC الدولارية',
    stance: 'cautious',
  },
  { ticker: 'PHDC', fx: 'neutral', basis: 'sector', stance: 'defensive' },
]

export function isUsdHedge(ticker: string): boolean {
  const row = USD_RADAR_ROWS.find((r) => r.ticker === ticker.toUpperCase())
  return row?.fx === 'hedge'
}
