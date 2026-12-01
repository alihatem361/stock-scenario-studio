export type TrendDirection = 'Bullish' | 'Neutral' | 'Bearish'

export interface Company {
  rank: number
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
  count: number
  sharePct: number
  change: number
  size: number
}

export const PRICE_AS_OF = '2026-11-29'

/**
 * 13 Selected Egyptian Exchange (EGX) stocks sourced directly from EGX_Selected_Stocks.xlsx
 * with official EGX English & Arabic company names and sector classifications.
 */
export const COMPANIES: Company[] = [
  {
    rank: 1,
    ticker: 'COMI',
    name: 'Commercial International Bank - Egypt (CIB)',
    nameAr: 'البنك التجاري الدولي - مصر (سي آي بي)',
    sector: 'Banks',
    sectorAr: 'بنوك',
    price: 84.5,
    change: 1.84,
    marketCap: 257,
    pe: 7.2,
    pb: 1.8,
    roe: 29.5,
    roa: 3.8,
    revenueGrowth: 18.6,
    epsGrowth: 21.1,
    dividend: 6.4,
    debtEquity: 0.45,
    rsi: 58,
    volume: 18400000,
    trend: 'Bullish',
    match: 92,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 2,
    ticker: 'TMGH',
    name: 'Talaat Moustafa Group Holding',
    nameAr: 'مجموعة طلعت مصطفى القابضة',
    sector: 'Real Estate',
    sectorAr: 'عقارات',
    price: 58.2,
    change: -0.62,
    marketCap: 120,
    pe: 10.4,
    pb: 3.1,
    roe: 27.8,
    roa: 8.7,
    revenueGrowth: 41.2,
    epsGrowth: 36.9,
    dividend: 0.8,
    debtEquity: 0.73,
    rsi: 52,
    volume: 9800000,
    trend: 'Neutral',
    match: 84,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 3,
    ticker: 'ETEL',
    name: 'Telecom Egypt',
    nameAr: 'المصرية للاتصالات',
    sector: 'Telecom, Media & Information Technology',
    sectorAr: 'اتصالات وإعلام وتكنولوجيا المعلومات',
    price: 38.9,
    change: -1.12,
    marketCap: 66,
    pe: 5.7,
    pb: 1.4,
    roe: 26.7,
    roa: 9.4,
    revenueGrowth: 16.8,
    epsGrowth: 13.5,
    dividend: 3.9,
    debtEquity: 0.84,
    rsi: 44,
    volume: 8400000,
    trend: 'Bearish',
    match: 77,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 4,
    ticker: 'FWRY',
    name: 'Fawry for Banking Technology and Electronic Payments',
    nameAr: 'فوري لتكنولوجيا البنوك والمدفوعات الإلكترونية',
    sector: 'Non-Bank Financial Services',
    sectorAr: 'خدمات مالية غير مصرفية',
    price: 6.15,
    change: 3.33,
    marketCap: 21,
    pe: 32.1,
    pb: 7.1,
    roe: 24.1,
    roa: 11.4,
    revenueGrowth: 42.5,
    epsGrowth: 39.2,
    dividend: 0,
    debtEquity: 0.27,
    rsi: 71,
    volume: 22500000,
    trend: 'Bullish',
    match: 81,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 5,
    ticker: 'EFIH',
    name: 'e-finance for Digital and Financial Investments',
    nameAr: 'إي فاينانس للاستثمارات المالية والرقمية',
    sector: 'Non-Bank Financial Services',
    sectorAr: 'خدمات مالية غير مصرفية',
    price: 23.74,
    change: 0.89,
    marketCap: 44,
    pe: 20.1,
    pb: 4.8,
    roe: 25.4,
    roa: 14.3,
    revenueGrowth: 27.2,
    epsGrowth: 25.6,
    dividend: 1.2,
    debtEquity: 0.07,
    rsi: 63,
    volume: 6100000,
    trend: 'Bullish',
    match: 85,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 6,
    ticker: 'ABUK',
    name: 'Abu Qir Fertilizers and Chemical Industries',
    nameAr: 'أبوقير للأسمدة والصناعات الكيماوية',
    sector: 'Basic Resources',
    sectorAr: 'موارد أساسية',
    price: 61.25,
    change: -1.84,
    marketCap: 78,
    pe: 6.4,
    pb: 2.1,
    roe: 36.2,
    roa: 22.4,
    revenueGrowth: -4.1,
    epsGrowth: -6.3,
    dividend: 8.4,
    debtEquity: 0.09,
    rsi: 39,
    volume: 6900000,
    trend: 'Bearish',
    match: 79,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 7,
    ticker: 'ADIB',
    name: 'Abu Dhabi Islamic Bank - Egypt (ADIB)',
    nameAr: 'مصرف أبوظبي الإسلامي - مصر',
    sector: 'Banks',
    sectorAr: 'بنوك',
    price: 48.65,
    change: 0.35,
    marketCap: 29,
    pe: 4.8,
    pb: 1.6,
    roe: 35.7,
    roa: 4.1,
    revenueGrowth: 30.2,
    epsGrowth: 33.6,
    dividend: 2.1,
    debtEquity: 0.38,
    rsi: 56,
    volume: 2100000,
    trend: 'Bullish',
    match: 91,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 8,
    ticker: 'HRHO',
    name: 'EFG Holding',
    nameAr: 'مجموعة إي إف جي القابضة',
    sector: 'Non-Bank Financial Services',
    sectorAr: 'خدمات مالية غير مصرفية',
    price: 21.8,
    change: 1.62,
    marketCap: 32,
    pe: 8.4,
    pb: 1.3,
    roe: 21.8,
    roa: 3.9,
    revenueGrowth: 29.4,
    epsGrowth: 26.8,
    dividend: 2.5,
    debtEquity: 0.68,
    rsi: 62,
    volume: 11400000,
    trend: 'Bullish',
    match: 88,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 9,
    ticker: 'ORAS',
    name: 'Orascom Construction PLC',
    nameAr: 'أوراسكوم كونستراكشون بي إل سي',
    sector: 'Contracting & Construction Engineering',
    sectorAr: 'مقاولات وإنشاءات هندسية',
    price: 316.4,
    change: -0.25,
    marketCap: 37,
    pe: 7.2,
    pb: 1.5,
    roe: 22.8,
    roa: 8.1,
    revenueGrowth: 14.2,
    epsGrowth: 12.9,
    dividend: 5.2,
    debtEquity: 0.39,
    rsi: 49,
    volume: 1250000,
    trend: 'Neutral',
    match: 86,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 10,
    ticker: 'MFPC',
    name: 'Misr Fertilizers Production Company (MOPCO)',
    nameAr: 'مصر لإنتاج الأسمدة - موبكو',
    sector: 'Basic Resources',
    sectorAr: 'موارد أساسية',
    price: 42.18,
    change: 0.48,
    marketCap: 97,
    pe: 5.9,
    pb: 1.9,
    roe: 34.8,
    roa: 20.7,
    revenueGrowth: 8.6,
    epsGrowth: 9.4,
    dividend: 7.7,
    debtEquity: 0.12,
    rsi: 54,
    volume: 4100000,
    trend: 'Neutral',
    match: 83,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 11,
    ticker: 'EFID',
    name: 'Edita Food Industries',
    nameAr: 'إيديتا للصناعات الغذائية',
    sector: 'Food, Beverages & Tobacco',
    sectorAr: 'أغذية ومشروبات وتبغ',
    price: 29.4,
    change: 1.15,
    marketCap: 21,
    pe: 11.4,
    pb: 4.1,
    roe: 33.2,
    roa: 15.6,
    revenueGrowth: 34.8,
    epsGrowth: 28.4,
    dividend: 2.8,
    debtEquity: 0.44,
    rsi: 60,
    volume: 3200000,
    trend: 'Bullish',
    match: 87,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 12,
    ticker: 'CCAP',
    name: 'Qalaa Holdings',
    nameAr: 'القلعة للاستثمارات المالية',
    sector: 'Non-Bank Financial Services',
    sectorAr: 'خدمات مالية غير مصرفية',
    price: 2.38,
    change: 2.15,
    marketCap: 4.3,
    pe: 6.8,
    pb: 1.2,
    roe: 16.5,
    roa: 4.8,
    revenueGrowth: 24.1,
    epsGrowth: 19.5,
    dividend: 0,
    debtEquity: 1.28,
    rsi: 65,
    volume: 34500000,
    trend: 'Bullish',
    match: 72,
    priceAsOf: PRICE_AS_OF,
  },
  {
    rank: 13,
    ticker: 'PHDC',
    name: 'Palm Hills Developments',
    nameAr: 'بالم هيلز للتعمير',
    sector: 'Real Estate',
    sectorAr: 'عقارات',
    price: 7.66,
    change: 1.06,
    marketCap: 23,
    pe: 9.8,
    pb: 1.7,
    roe: 19.3,
    roa: 6.2,
    revenueGrowth: 28.4,
    epsGrowth: 24.6,
    dividend: 0.7,
    debtEquity: 0.91,
    rsi: 59,
    volume: 14300000,
    trend: 'Bullish',
    match: 80,
    priceAsOf: PRICE_AS_OF,
  },
]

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

/**
 * Exact 7 EGX sectors from Sector Summary sheet of EGX_Selected_Stocks.xlsx
 */
export const SECTOR_SUMMARIES: SectorSummary[] = [
  {
    name: 'Non-Bank Financial Services',
    nameAr: 'خدمات مالية غير مصرفية',
    count: 4,
    sharePct: 30.8,
    change: 2.0,
    size: 4,
  },
  {
    name: 'Banks',
    nameAr: 'بنوك',
    count: 2,
    sharePct: 15.4,
    change: 1.1,
    size: 2,
  },
  {
    name: 'Real Estate',
    nameAr: 'عقارات',
    count: 2,
    sharePct: 15.4,
    change: 0.2,
    size: 2,
  },
  {
    name: 'Basic Resources',
    nameAr: 'موارد أساسية',
    count: 2,
    sharePct: 15.4,
    change: -0.7,
    size: 2,
  },
  {
    name: 'Telecom, Media & Information Technology',
    nameAr: 'اتصالات وإعلام وتكنولوجيا المعلومات',
    count: 1,
    sharePct: 7.7,
    change: -1.1,
    size: 1,
  },
  {
    name: 'Contracting & Construction Engineering',
    nameAr: 'مقاولات وإنشاءات هندسية',
    count: 1,
    sharePct: 7.7,
    change: -0.3,
    size: 1,
  },
  {
    name: 'Food, Beverages & Tobacco',
    nameAr: 'أغذية ومشروبات وتبغ',
    count: 1,
    sharePct: 7.7,
    change: 1.2,
    size: 1,
  },
]
