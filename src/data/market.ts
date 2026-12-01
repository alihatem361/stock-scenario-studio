export type TrendDirection = 'Bullish' | 'Neutral' | 'Bearish'

export interface Company {
  ticker: string
  name: string
  nameAr: string
  sector: string
  sectorAr: string
  price: number
  change: number
  marketCap: number // in billions EGP
  pe: number
  pb: number
  roe: number
  roa: number
  revenueGrowth: number
  epsGrowth: number
  dividend: number
  debtEquity: number
  rsi: number
  volume: number
  trend: TrendDirection
  match: number
  priceAsOf?: string
}

export interface MarketIndex {
  name: string
  region: string
  regionAr: string
  value: string
  change: number
  points: number[]
}

export interface MarketSession {
  name: string
  zone: string
  open: number
  close: number
  nameAr: string
  hours: string
  status: 'Open' | 'Closed'
  statusAr: string
  change: number
}

export interface HistoricalYear {
  year: string
  revenue: number
  income: number
  eps: number
  price: number
}

export interface SectorSummary {
  name: string
  nameAr: string
  change: number
  size: number
}

type RawCompanyRow = [
  string,
  string,
  string,
  string,
  string,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  TrendDirection,
  number,
]

const RAW_COMPANIES: RawCompanyRow[] = [
  ['COMI', 'Commercial International Bank', 'البنك التجاري الدولي', 'Banks', 'البنوك', 75.42, 1.84, 229, 6.9, 1.8, 32.4, 3.8, 18.6, 21.1, 1.9, 0.42, 58, 18400000, 'Bullish', 92],
  ['SWDY', 'Elsewedy Electric', 'السويدي إليكتريك', 'Industrial', 'الصناعة', 67.1, 2.41, 145, 8.7, 2.4, 29.1, 10.2, 31.4, 28.3, 1.3, 0.61, 64, 12100000, 'Bullish', 89],
  ['TMGH', 'Talaat Moustafa Group', 'مجموعة طلعت مصطفى', 'Real Estate', 'العقارات', 58.3, -0.62, 120, 10.4, 3.1, 27.8, 8.7, 41.2, 36.9, 0.8, 0.73, 52, 9800000, 'Neutral', 84],
  ['EAST', 'Eastern Company', 'الشرقية إيسترن', 'FMCG', 'السلع الاستهلاكية', 34.72, 0.93, 83, 7.8, 2.9, 38.5, 18.2, 12.1, 14.7, 6.1, 0.18, 61, 7600000, 'Bullish', 88],
  ['FWRY', 'Fawry', 'فوري', 'Technology', 'التكنولوجيا', 6.21, 3.33, 21, 32.4, 7.2, 24.1, 11.4, 42.5, 39.2, 0, 0.27, 71, 22500000, 'Bullish', 81],
  ['ETEL', 'Telecom Egypt', 'المصرية للاتصالات', 'Telecom', 'الاتصالات', 38.9, -1.12, 66, 5.7, 1.4, 26.7, 9.4, 16.8, 13.5, 3.9, 0.84, 44, 8400000, 'Bearish', 77],
  ['PHDC', 'Palm Hills Developments', 'بالم هيلز للتعمير', 'Real Estate', 'العقارات', 7.66, 1.06, 23, 9.8, 1.7, 19.3, 6.2, 28.4, 24.6, 0.7, 0.91, 59, 14300000, 'Bullish', 80],
  ['ORAS', 'Orascom Construction', 'أوراسكوم كونستراكشون', 'Industrial', 'الصناعة', 316.4, -0.25, 37, 7.2, 1.5, 22.8, 8.1, 14.2, 12.9, 5.2, 0.39, 49, 1250000, 'Neutral', 86],
  ['ABUK', 'Abu Qir Fertilizers', 'أبو قير للأسمدة', 'Petrochemicals', 'البتروكيماويات', 61.25, -1.84, 78, 6.4, 2.1, 36.2, 22.4, -4.1, -6.3, 8.4, 0.09, 39, 6900000, 'Bearish', 74],
  ['MFPC', 'Misr Fertilizers', 'مصر لإنتاج الأسمدة', 'Petrochemicals', 'البتروكيماويات', 42.18, 0.48, 97, 5.9, 1.9, 34.8, 20.7, 8.6, 9.4, 7.7, 0.12, 54, 4100000, 'Neutral', 79],
  ['CLHO', 'Cleopatra Hospitals', 'مستشفى كليوباترا', 'Healthcare', 'الرعاية الصحية', 8.45, 2.05, 13, 18.2, 3.2, 18.6, 10.1, 22.5, 20.3, 1.1, 0.31, 67, 5600000, 'Bullish', 83],
  ['ISPH', 'Ibnsina Pharma', 'ابن سينا فارما', 'Healthcare', 'الرعاية الصحية', 4.07, -0.73, 6, 13.7, 2.3, 17.9, 5.4, 17.3, 15.8, 0.9, 1.12, 46, 7200000, 'Neutral', 70],
  ['JUFO', 'Juhayna Food Industries', 'جهينة للصناعات الغذائية', 'FMCG', 'السلع الاستهلاكية', 21.33, 1.24, 20, 11.6, 2.7, 24.3, 12.8, 19.7, 18.9, 2.4, 0.33, 62, 3700000, 'Bullish', 85],
  ['ADIB', 'Abu Dhabi Islamic Bank Egypt', 'مصرف أبو ظبي الإسلامي', 'Banks', 'البنوك', 48.65, 0.35, 24, 4.8, 1.6, 35.7, 4.1, 30.2, 33.6, 2.1, 0.38, 56, 2100000, 'Bullish', 91],
  ['QNBA', 'QNB Alahli', 'بنك قطر الوطني الأهلي', 'Banks', 'البنوك', 31.1, -0.16, 69, 5.5, 1.3, 27.1, 3.2, 20.4, 23.8, 3.4, 0.41, 47, 1800000, 'Neutral', 87],
  ['OCDI', 'Sixth of October Development', 'السادس من أكتوبر للتنمية', 'Real Estate', 'العقارات', 68.9, 2.76, 24, 9.2, 2.2, 26.3, 7.9, 35.7, 31.1, 1.5, 0.66, 69, 2900000, 'Bullish', 88],
  ['EFIH', 'eFinance', 'إي فاينانس', 'Technology', 'التكنولوجيا', 23.74, 0.89, 44, 20.1, 4.8, 25.4, 14.3, 27.2, 25.6, 1.2, 0.07, 63, 6100000, 'Bullish', 82],
  ['AMOC', 'Alexandria Mineral Oils', 'الإسكندرية للزيوت المعدنية', 'Petrochemicals', 'البتروكيماويات', 9.82, -2.19, 13, 6.1, 1.5, 25.8, 15.7, -7.5, -9.1, 9.2, 0.14, 35, 8800000, 'Bearish', 65],
  ['RAYA', 'Raya Holding', 'راية القابضة', 'Technology', 'التكنولوجيا', 3.18, 1.6, 7, 12.8, 2.6, 21.7, 7.1, 25.4, 22.7, 0.4, 0.88, 66, 11200000, 'Bullish', 78],
  ['MCQE', 'Misr Cement Qena', 'مصر للأسمنت قنا', 'Industrial', 'الصناعة', 27.4, -0.91, 2, 7.7, 1.2, 16.4, 7.9, 10.3, 11.7, 5.8, 0.29, 43, 950000, 'Neutral', 73],
  ['ALCN', 'Alexandria Containers', 'الإسكندرية لتداول الحاويات', 'Industrial', 'الصناعة', 41.66, 0.72, 31, 8.3, 2.8, 37.2, 26.6, 15.1, 16.3, 6.4, 0.02, 57, 1600000, 'Bullish', 90],
  ['MNHD', 'Madinet Masr', 'مدينة مصر', 'Real Estate', 'العقارات', 4.9, 3.16, 10, 8.5, 1.9, 23.1, 7.2, 44.3, 40.8, 1, 0.54, 73, 19700000, 'Bullish', 86],
  ['AUTO', 'GB Corp', 'جي بي كورب', 'Industrial', 'الصناعة', 15.25, -0.39, 17, 6.8, 1.8, 28.2, 9.6, 21.8, 19.2, 2.6, 0.78, 51, 4500000, 'Neutral', 81],
  ['ORASCOM', 'Orascom Investment', 'أوراسكوم للاستثمار', 'Financials', 'الخدمات المالية', 0.43, 1.18, 3, 14.2, 1.1, 8.4, 4.1, 6.3, 7.2, 0, 0.15, 60, 28200000, 'Neutral', 58],
]

export const PRICE_AS_OF = '2026-11-29'

const LATEST_PRICES: Record<string, number> = {
  COMI: 84.5,
  FWRY: 6.15,
  TMGH: 58.2,
  SWDY: 42.1,
}

const FUNDAMENTAL_OVERRIDES: Record<string, Partial<Company>> = {
  COMI: { pe: 7.2, pb: 1.8, dividend: 6.4, roe: 29.5, debtEquity: 0.45 },
}

const round1 = (v: number) => Math.round(v * 10) / 10
const round2 = (v: number) => Math.round(v * 100) / 100

function applyLatestPrice(c: Company): Company {
  const latest = LATEST_PRICES[c.ticker]
  if (!latest) return c
  const ratio = latest / c.price
  return {
    ...c,
    price: latest,
    marketCap: Math.round(c.marketCap * ratio),
    pe: round1(c.pe * ratio),
    pb: round1(c.pb * ratio),
    dividend: round2(c.dividend / ratio),
    priceAsOf: PRICE_AS_OF,
  }
}

export const COMPANIES: Company[] = RAW_COMPANIES.map((row) =>
  applyLatestPrice({
    ticker: row[0],
    name: row[1],
    nameAr: row[2],
    sector: row[3],
    sectorAr: row[4],
    price: row[5],
    change: row[6],
    marketCap: row[7],
    pe: row[8],
    pb: row[9],
    roe: row[10],
    roa: row[11],
    revenueGrowth: row[12],
    epsGrowth: row[13],
    dividend: row[14],
    debtEquity: row[15],
    rsi: row[16],
    volume: row[17],
    trend: row[18],
    match: row[19],
  })
).map((c) => ({ ...c, ...(FUNDAMENTAL_OVERRIDES[c.ticker] ?? {}) }))

export function getCompany(ticker: string): Company | undefined {
  return COMPANIES.find((c) => c.ticker === ticker.toUpperCase())
}

export const MARKET_INDICES: MarketIndex[] = [
  {
    name: 'S&P 500',
    region: 'United States',
    regionAr: 'الولايات المتحدة',
    value: '5,842.19',
    change: 0.64,
    points: [30, 32, 31, 35, 34, 38, 40, 39, 44, 46, 45, 50],
  },
  {
    name: 'Nasdaq 100',
    region: 'United States',
    regionAr: 'الولايات المتحدة',
    value: '20,417.83',
    change: 1.08,
    points: [26, 29, 28, 33, 36, 34, 40, 43, 41, 47, 50, 54],
  },
  {
    name: 'Dow Jones',
    region: 'United States',
    regionAr: 'الولايات المتحدة',
    value: '43,128.40',
    change: -0.21,
    points: [44, 43, 45, 42, 41, 43, 40, 39, 41, 38, 39, 37],
  },
  {
    name: 'EGX 30',
    region: 'Egypt',
    regionAr: 'مصر',
    value: '30,842.61',
    change: 1.24,
    points: [28, 30, 29, 34, 32, 38, 42, 40, 46, 49, 47, 54],
  },
  {
    name: 'TASI',
    region: 'Saudi Arabia',
    regionAr: 'السعودية',
    value: '11,964.75',
    change: 0.37,
    points: [25, 26, 29, 27, 33, 32, 34, 36, 35, 39, 41, 43],
  },
]

export const MARKET_SESSIONS: MarketSession[] = [
  {
    name: 'Wall Street',
    zone: 'America/New_York',
    open: 570,
    close: 960,
    nameAr: 'وول ستريت',
    hours: '09:30 – 16:00 ET',
    status: 'Open',
    statusAr: 'مفتوحة',
    change: 0.64,
  },
  {
    name: 'Europe',
    zone: 'Europe/London',
    open: 480,
    close: 990,
    nameAr: 'أوروبا',
    hours: '08:00 – 16:30 GMT',
    status: 'Closed',
    statusAr: 'مغلقة',
    change: 0.18,
  },
  {
    name: 'Middle East',
    zone: 'Asia/Dubai',
    open: 600,
    close: 900,
    nameAr: 'الشرق الأوسط',
    hours: '10:00 – 15:00 GST',
    status: 'Closed',
    statusAr: 'مغلقة',
    change: 0.81,
  },
  {
    name: 'Asia',
    zone: 'Asia/Tokyo',
    open: 540,
    close: 900,
    nameAr: 'آسيا',
    hours: '09:00 – 15:00 JST',
    status: 'Closed',
    statusAr: 'مغلقة',
    change: -0.34,
  },
]

export const HISTORICAL_YEARS: HistoricalYear[] = [
  { year: '2020', revenue: 48, income: 9, eps: 2.1, price: 31 },
  { year: '2021', revenue: 56, income: 12, eps: 2.8, price: 38 },
  { year: '2022', revenue: 68, income: 16, eps: 3.5, price: 45 },
  { year: '2023', revenue: 85, income: 23, eps: 4.7, price: 58 },
  { year: '2024', revenue: 106, income: 31, eps: 5.9, price: 67 },
  { year: '2025', revenue: 128, income: 39, eps: 7.1, price: 75 },
]

export const SECTOR_SUMMARIES: SectorSummary[] = [
  { name: 'Banks', nameAr: 'البنوك', change: 2.3, size: 3 },
  { name: 'Technology', nameAr: 'التكنولوجيا', change: 1.8, size: 2 },
  { name: 'Industrial', nameAr: 'الصناعة', change: 0.9, size: 3 },
  { name: 'Real Estate', nameAr: 'العقارات', change: 0.4, size: 3 },
  { name: 'FMCG', nameAr: 'السلع الاستهلاكية', change: -0.3, size: 2 },
  { name: 'Healthcare', nameAr: 'الرعاية الصحية', change: -0.8, size: 2 },
  { name: 'Petrochemicals', nameAr: 'البتروكيماويات', change: -1.6, size: 3 },
  { name: 'Telecom', nameAr: 'الاتصالات', change: -0.6, size: 2 },
]
