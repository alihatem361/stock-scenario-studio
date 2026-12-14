import { COMPANIES, type Company } from './market'
import { REAL_PERFORMANCE, REAL_PRICE_SERIES } from './real-market-data'

export const STATEMENT_UNIT = 'Millions'
export const DATASET_SOURCE =
  'Stockscene sample dataset (structure modelled on company financial statements / EGX)'
export const DATASET_AS_OF = '2026-09-17'

export const DISCLOSURE_CATEGORIES = [
  'Financial Results',
  'Corporate Actions',
  'Dividends',
  'Board Decisions',
  'General Assemblies',
  'Capital Changes',
  'Ownership Changes',
  'Mergers & Acquisitions',
  'Material Announcements',
  'Other Disclosures',
] as const

export type DisclosureCategory = (typeof DISCLOSURE_CATEGORIES)[number]

export const DISCLOSURE_CATEGORY_AR: Record<DisclosureCategory, string> = {
  'Financial Results': 'نتائج الأعمال',
  'Corporate Actions': 'إجراءات الشركة',
  Dividends: 'التوزيعات',
  'Board Decisions': 'قرارات مجلس الإدارة',
  'General Assemblies': 'الجمعيات العامة',
  'Capital Changes': 'تغيرات رأس المال',
  'Ownership Changes': 'تغيرات الملكية',
  'Mergers & Acquisitions': 'الاندماج والاستحواذ',
  'Material Announcements': 'إعلانات جوهرية',
  'Other Disclosures': 'إفصاحات أخرى',
}

export type PriceRangeKey = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '3Y' | '5Y'

export interface IncomeStatementRow {
  period: string
  revenue: number
  operatingRevenue: number
  grossProfit?: number
  operatingIncome: number
  pretaxIncome: number
  incomeTax: number
  netIncome: number
  netIncomeAttributable: number
  eps: number
}

export interface BalanceSheetRow {
  period: string
  totalAssets: number
  totalLiabilities: number
  equity: number
  cash?: number
  receivables?: number
  inventory?: number
  ppe?: number
  currentAssets?: number
  nonCurrentAssets?: number
  currentLiabilities?: number
  nonCurrentLiabilities?: number
}

export interface CashFlowRow {
  period: string
  operating: number
  investing: number
  financing: number
  netChange: number
  cashBegin: number
  cashEnd: number
}

export interface DisclosureAiBrief {
  fact: string
  analysis: string
  interpretation: string
  affected: string[]
  review: string[]
}

export interface Disclosure {
  id: string
  ticker: string
  date: string
  time: string
  category: DisclosureCategory
  title: string
  titleAr: string
  summary: string
  summaryAr: string
  status: 'Published' | 'Updated'
  hasAttachment: boolean
  source: string
  sourceAr: string
  body: string[]
  bodyAr: string[]
  ai: DisclosureAiBrief
  aiAr: DisclosureAiBrief
}

export interface DividendRecord {
  year: number
  announced: string
  recordDate: string
  distribution: string
  type: 'Cash' | 'Interim Cash'
  perShare: number
  total: number
  status: 'Approved' | 'Distributed'
}

export interface ShareholderRecord {
  name: string
  shares: number
  pct: number
  change: number
  asOf: string
}

export interface CompanyIntel {
  company: Company
  detailedStatements: boolean
  profile: {
    isin: string
    listingDate: string
    fiscalYearEnd: string
    sharesOutstanding: number
    freeFloat: number
    employees?: number
    auditor?: string
    website: string
    ir: {
      address?: string
      email?: string
      phone?: string
      website?: string
    }
  }
  quote: {
    volume: number
    marketCap: number
    sharesOutstanding: number
    freeFloat: number
    high52: number
    low52: number
    eps: number
    avgVolume: number
  }
  performance: Record<PriceRangeKey, number>
  priceSeries: Record<PriceRangeKey, { t: string; price: number }[]>
  annual: {
    periods: string[]
    balance: BalanceSheetRow[]
    income: IncomeStatementRow[]
    cash: CashFlowRow[]
  }
  quarterly: {
    periods: string[]
    balance: BalanceSheetRow[]
    income: IncomeStatementRow[]
    cash: CashFlowRow[]
  }
  disclosures: Disclosure[]
  dividends: DividendRecord[]
  shareholders: ShareholderRecord[]
  ownership: {
    freeFloat: number
    foreign: number
    management: number
    institutional: number
  }
  peers: string[]
}

function hashSeed(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function createPrng(seed: number): () => number {
  let s = seed || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    s >>>= 0
    return s / 4294967296
  }
}

const r2 = (v: number) => Math.round(v * 100) / 100
const r1 = (v: number) => Math.round(v * 10) / 10

const SECTOR_MARGIN: Record<string, number> = {
  Banks: 0.34,
  'Non-Bank Financial Services': 0.2,
  'Real Estate': 0.21,
  'Basic Resources': 0.26,
  'Telecom, Media & Information Technology': 0.17,
  'Contracting & Construction Engineering': 0.11,
  'Food, Beverages & Tobacco': 0.15,
}

const SECTOR_ASSETS_TO_EQUITY: Record<string, number> = {
  Banks: 7.4,
  'Non-Bank Financial Services': 3.4,
  'Real Estate': 2.1,
  'Basic Resources': 1.6,
  'Telecom, Media & Information Technology': 2.3,
  'Contracting & Construction Engineering': 1.9,
  'Food, Beverages & Tobacco': 1.8,
}

const ANNUAL_PERIODS = ['FY2025', 'FY2024', 'FY2023', 'FY2022']
const QUARTERLY_PERIODS = ['Q2 2026', 'Q1 2026', 'Q4 2025', 'Q3 2025']

function buildDisclosures(company: Company, rand: () => number): Disclosure[] {
  const nameAr = company.nameAr ?? company.name
  const templates: {
    cat: DisclosureCategory
    title: string
    titleAr: string
    summary: string
    summaryAr: string
    date: string
    time: string
  }[] = [
    {
      cat: 'Financial Results',
      title: `${company.ticker} announces results for the period ended 30 June 2026`,
      titleAr: `${company.ticker} تعلن نتائج أعمالها عن الفترة المنتهية في 30 يونيو 2026`,
      summary: 'Consolidated interim financial statements submitted to the exchange.',
      summaryAr: 'تم تقديم القوائم المالية المجمعة الدورية إلى البورصة.',
      date: '2026-08-12',
      time: '16:05',
    },
    {
      cat: 'Board Decisions',
      title: 'Board of directors approves the interim financial statements',
      titleAr: 'مجلس الإدارة يعتمد القوائم المالية الدورية',
      summary: 'The board reviewed and approved the interim statements and the management report.',
      summaryAr: 'استعرض المجلس واعتمد القوائم الدورية وتقرير الإدارة.',
      date: '2026-08-11',
      time: '14:30',
    },
    {
      cat: 'Dividends',
      title: 'Board proposes a cash dividend for the financial year',
      titleAr: 'مجلس الإدارة يقترح توزيع أرباح نقدية عن السنة المالية',
      summary: 'A cash dividend proposal was referred to the ordinary general assembly.',
      summaryAr: 'تم إحالة مقترح التوزيعات النقدية إلى الجمعية العامة العادية.',
      date: '2026-03-18',
      time: '11:20',
    },
    {
      cat: 'General Assemblies',
      title: 'Invitation to the ordinary general assembly meeting',
      titleAr: 'دعوة لحضور اجتماع الجمعية العامة العادية',
      summary:
        'Shareholders invited to review the annual report, statements and profit appropriation.',
      summaryAr: 'دعوة المساهمين لمراجعة التقرير السنوي والقوائم المالية ومقترح توزيع الأرباح.',
      date: '2026-03-02',
      time: '10:00',
    },
    {
      cat: 'Financial Results',
      title: `${company.ticker} announces annual results for the financial year 2025`,
      titleAr: `${company.ticker} تعلن النتائج السنوية للسنة المالية 2025`,
      summary: 'Audited annual consolidated financial statements submitted to the exchange.',
      summaryAr: 'تم تقديم القوائم المالية السنوية المجمعة المراجعة إلى البورصة.',
      date: '2026-02-24',
      time: '17:40',
    },
    {
      cat: 'Corporate Actions',
      title: 'Update on the company operating and expansion plan',
      titleAr: 'تحديث بشأن خطة التشغيل والتوسع بالشركة',
      summary:
        'The company published an operational update covering capacity and delivery timelines.',
      summaryAr: 'نشرت الشركة تحديثًا تشغيليًا يغطي الطاقة الإنتاجية والجداول الزمنية للتسليم.',
      date: '2026-01-19',
      time: '13:15',
    },
    {
      cat: 'Ownership Changes',
      title: 'Notification of a change in a major shareholder stake',
      titleAr: 'إخطار بتغير حصة أحد كبار المساهمين',
      summary:
        'A shareholder crossing a disclosure threshold notified the company of a stake change.',
      summaryAr: 'أخطر أحد المساهمين الشركة بتغير حصته بعد تجاوزه حد الإفصاح.',
      date: '2025-11-27',
      time: '15:50',
    },
    {
      cat: 'Capital Changes',
      title: 'Board studies an increase in the issued capital',
      titleAr: 'مجلس الإدارة يدرس زيادة رأس المال المصدر',
      summary: 'The board reviewed a proposal to increase issued capital, subject to approvals.',
      summaryAr: 'استعرض المجلس مقترحًا لزيادة رأس المال المصدر رهنًا بالموافقات اللازمة.',
      date: '2025-10-14',
      time: '12:05',
    },
    {
      cat: 'Financial Results',
      title: `${company.ticker} announces results for the period ended 30 September 2025`,
      titleAr: `${company.ticker} تعلن نتائج أعمالها عن الفترة المنتهية في 30 سبتمبر 2025`,
      summary: 'Interim financial statements for the nine-month period submitted.',
      summaryAr: 'تم تقديم القوائم المالية الدورية عن فترة التسعة أشهر.',
      date: '2025-11-09',
      time: '16:25',
    },
    {
      cat: 'Material Announcements',
      title: 'Clarification regarding market circulated information',
      titleAr: 'إيضاح بشأن معلومات متداولة في السوق',
      summary: 'The company responded to an exchange request for clarification.',
      summaryAr: 'ردّت الشركة على طلب البورصة بتقديم إيضاح.',
      date: '2025-09-08',
      time: '09:45',
    },
    {
      cat: 'Mergers & Acquisitions',
      title: 'Preliminary discussions regarding a potential transaction',
      titleAr: 'مناقشات أولية بشأن صفقة محتملة',
      summary: 'Non-binding discussions disclosed in line with continuous disclosure rules.',
      summaryAr: 'تم الإفصاح عن مناقشات غير ملزمة التزامًا بقواعد الإفصاح المستمر.',
      date: '2025-06-23',
      time: '14:10',
    },
    {
      cat: 'Dividends',
      title: 'Distribution schedule for the approved cash dividend',
      titleAr: 'جدول صرف التوزيعات النقدية المعتمدة',
      summary: 'The company published record and distribution dates for the approved dividend.',
      summaryAr: 'نشرت الشركة تاريخ الاستحقاق وتاريخ الصرف للتوزيعات المعتمدة.',
      date: '2025-04-15',
      time: '11:35',
    },
    {
      cat: 'Board Decisions',
      title: 'Changes in the composition of the board of directors',
      titleAr: 'تغييرات في تشكيل مجلس الإدارة',
      summary: 'The board announced changes in membership and committee assignments.',
      summaryAr: 'أعلن المجلس تغييرات في العضوية وتوزيع اللجان.',
      date: '2025-02-11',
      time: '13:05',
    },
    {
      cat: 'Other Disclosures',
      title: 'Sustainability and governance report publication',
      titleAr: 'نشر تقرير الاستدامة والحوكمة',
      summary: 'The company published its annual governance and sustainability disclosures.',
      summaryAr: 'نشرت الشركة إفصاحاتها السنوية عن الحوكمة والاستدامة.',
      date: '2024-12-05',
      time: '10:30',
    },
  ]

  return templates.map((d, idx) => ({
    id: `${company.ticker.toLowerCase()}-${d.date.replace(/-/g, '')}-${idx}`,
    ticker: company.ticker,
    date: d.date,
    time: d.time,
    category: d.cat,
    title: d.title,
    titleAr: d.titleAr,
    summary: d.summary,
    summaryAr: d.summaryAr,
    status: idx === 0 ? 'Published' : rand() > 0.9 ? 'Updated' : 'Published',
    hasAttachment: idx % 3 !== 2,
    source: 'Sample disclosure feed (structure modelled on EGX continuous disclosure)',
    sourceAr: 'تدفق إفصاحات توضيحي (هيكله مبني على قواعد الإفصاح المستمر بالبورصة المصرية)',
    body: [
      `${company.name} (${company.ticker}) submitted the following disclosure to the exchange on ${d.date} at ${d.time}.`,
      d.summary,
      'This record is part of the Stockscene sample dataset. It reproduces the structure of an exchange disclosure so the platform experience can be demonstrated end to end, and it is not an official company statement or an official exchange document.',
    ],
    bodyAr: [
      `قدّمت ${nameAr} (${company.ticker}) الإفصاح التالي إلى البورصة بتاريخ ${d.date} في تمام الساعة ${d.time}.`,
      d.summaryAr,
      'هذا السجل جزء من البيانات التوضيحية الخاصة بـ Stockscene، ويحاكي هيكل إفصاح البورصة لعرض تجربة المنصة كاملة، وهو ليس بيانًا رسميًا من الشركة ولا مستندًا رسميًا صادرًا عن البورصة.',
    ],
    ai: {
      fact: `${d.cat} disclosure published on ${d.date}: ${d.title}.`,
      analysis:
        d.cat === 'Financial Results'
          ? 'Reported figures update the trailing twelve-month base used for valuation and profitability metrics.'
          : d.cat === 'Dividends'
            ? 'A dividend decision affects the distribution schedule and the trailing dividend yield calculation.'
            : d.cat === 'Capital Changes'
              ? 'A change in issued capital affects share count, per-share metrics and ownership percentages.'
              : 'The disclosure updates company-level context used by screening and comparison views.',
      interpretation:
        'Interpretation is generated from the structured sample dataset and is not a recommendation, a forecast, or a statement made by the company.',
      affected:
        d.cat === 'Financial Results'
          ? ['Revenue', 'Net income', 'EPS', 'P/E']
          : d.cat === 'Dividends'
            ? ['Dividend per share', 'Dividend yield', 'Payout']
            : d.cat === 'Capital Changes'
              ? ['Shares outstanding', 'EPS', 'Free float']
              : ['Company profile', 'Shareholding'],
      review:
        d.cat === 'Financial Results'
          ? ['Income statement', 'Cash flow statement']
          : d.cat === 'Dividends'
            ? ['Cash flow statement', "Shareholders' equity"]
            : ['Balance sheet', 'Shareholding'],
    },
    aiAr: {
      fact: `إفصاح ضمن تصنيف «${DISCLOSURE_CATEGORY_AR[d.cat]}» منشور بتاريخ ${d.date}: ${d.titleAr}.`,
      analysis:
        d.cat === 'Financial Results'
          ? 'الأرقام المعلنة تُحدّث قاعدة الاثني عشر شهرًا المتحركة المستخدمة في مؤشرات التقييم والربحية.'
          : d.cat === 'Dividends'
            ? 'قرار التوزيعات يؤثر على جدول الصرف وعلى احتساب عائد التوزيعات المتحرك.'
            : d.cat === 'Capital Changes'
              ? 'تغير رأس المال المصدر يؤثر على عدد الأسهم ومؤشرات نصيب السهم ونسب الملكية.'
              : 'يحدّث هذا الإفصاح سياق الشركة المستخدم في شاشات الفاحص والمقارنة.',
      interpretation:
        'التفسير مولّد من البيانات التوضيحية المهيكلة، وهو ليس توصية ولا تنبؤًا ولا بيانًا صادرًا عن الشركة.',
      affected:
        d.cat === 'Financial Results'
          ? ['الإيرادات', 'صافي الربح', 'ربحية السهم', 'مكرر الربحية']
          : d.cat === 'Dividends'
            ? ['التوزيع لكل سهم', 'عائد التوزيعات', 'نسبة التوزيع']
            : d.cat === 'Capital Changes'
              ? ['عدد الأسهم القائمة', 'ربحية السهم', 'الأسهم الحرة']
              : ['الملف التعريفي للشركة', 'هيكل الملكية'],
      review:
        d.cat === 'Financial Results'
          ? ['قائمة الدخل', 'قائمة التدفقات النقدية']
          : d.cat === 'Dividends'
            ? ['قائمة التدفقات النقدية', 'حقوق المساهمين']
            : ['الميزانية العمومية', 'هيكل الملكية'],
    },
  }))
}

function buildCompanyIntel(company: Company): CompanyIntel {
  const rand = createPrng(hashSeed(company.ticker))
  const detailed = COMPANIES.findIndex((c) => c.ticker === company.ticker) < 12
  const shares = (company.marketCap * 1000) / company.price
  const netIncomeBase = (company.marketCap * 1000) / company.pe
  const netMargin = SECTOR_MARGIN[company.sector] ?? 0.15
  const revenueBase = netIncomeBase / netMargin
  const equityBase = (company.marketCap * 1000) / company.pb
  const assetsBase = equityBase * (SECTOR_ASSETS_TO_EQUITY[company.sector] ?? 2)
  const freeFloat = r1(22 + rand() * 48)
  const revGrowthDec = company.revenueGrowth / 100
  const decayFactor = (idx: number, rate: number) => (1 + rate * (1 - idx * 0.12)) ** -1

  const annualIncome: IncomeStatementRow[] = ANNUAL_PERIODS.map((period, idx) => {
    let rev = revenueBase
    let ni = netIncomeBase
    for (let k = 0; k < idx; k++) {
      rev *= decayFactor(k, revGrowthDec)
      ni *= decayFactor(k, (company.epsGrowth / 100) * 0.9)
    }
    const gross = rev * (0.3 + netMargin)
    const opInc = ni * 1.32
    const pretax = ni * 1.24
    return {
      period,
      revenue: r1(rev),
      operatingRevenue: r1(rev * 0.94),
      grossProfit: detailed ? r1(gross) : undefined,
      operatingIncome: r1(opInc),
      pretaxIncome: r1(pretax),
      incomeTax: r1(pretax - ni),
      netIncome: r1(ni),
      netIncomeAttributable: r1(ni * 0.96),
      eps: r2(ni / shares),
    }
  })

  const annualBalance: BalanceSheetRow[] = ANNUAL_PERIODS.map((period, idx) => {
    const scale = (1 + revGrowthDec * 0.7) ** -idx
    const totalAssets = assetsBase * scale
    const equity = equityBase * scale
    const totalLiabilities = totalAssets - equity
    const curAssets = totalAssets * (company.sector === 'Banks' ? 0.62 : 0.44)
    const curLiab = totalLiabilities * 0.52
    return {
      period,
      totalAssets: r1(totalAssets),
      totalLiabilities: r1(totalLiabilities),
      equity: r1(equity),
      ...(detailed
        ? {
            cash: r1(totalAssets * (0.08 + rand() * 0.05)),
            receivables: r1(totalAssets * 0.14),
            inventory: company.sector === 'Banks' ? undefined : r1(totalAssets * 0.09),
            ppe: r1(totalAssets * 0.21),
            currentAssets: r1(curAssets),
            nonCurrentAssets: r1(totalAssets - curAssets),
            currentLiabilities: r1(curLiab),
            nonCurrentLiabilities: r1(totalLiabilities - curLiab),
          }
        : {}),
    }
  })

  const annualCash: CashFlowRow[] = ANNUAL_PERIODS.map((period, idx) => {
    const ni = annualIncome[idx].netIncome
    const operating = r1(ni * (1.18 + rand() * 0.25))
    const investing = r1(-ni * (0.42 + rand() * 0.3))
    const financing = r1(-ni * (0.3 + rand() * 0.25))
    const netChange = r1(operating + investing + financing)
    const cashBegin = r1(annualBalance[idx].totalAssets * 0.07)
    return {
      period,
      operating,
      investing,
      financing,
      netChange,
      cashBegin,
      cashEnd: r1(cashBegin + netChange),
    }
  })

  const quarterlyIncome: IncomeStatementRow[] = QUARTERLY_PERIODS.map((period, idx) => {
    const base = annualIncome[0]
    const factor = 0.25 * (1 + (0.06 - idx * 0.03))
    return {
      period,
      revenue: r1(base.revenue * factor),
      operatingRevenue: r1(base.operatingRevenue * factor),
      grossProfit: base.grossProfit ? r1(base.grossProfit * factor) : undefined,
      operatingIncome: r1(base.operatingIncome * factor),
      pretaxIncome: r1(base.pretaxIncome * factor),
      incomeTax: r1(base.incomeTax * factor),
      netIncome: r1(base.netIncome * factor),
      netIncomeAttributable: r1(base.netIncomeAttributable * factor),
      eps: r2(base.eps * factor),
    }
  })

  const quarterlyBalance: BalanceSheetRow[] = QUARTERLY_PERIODS.map((period, idx) => {
    const base = annualBalance[0]
    const factor = 1 + (0.04 - idx * 0.02)
    const scaleOpt = (v?: number) => (v === undefined ? undefined : r1(v * factor))
    return {
      period,
      totalAssets: r1(base.totalAssets * factor),
      totalLiabilities: r1(base.totalLiabilities * factor),
      equity: r1(base.equity * factor),
      cash: scaleOpt(base.cash),
      receivables: scaleOpt(base.receivables),
      inventory: scaleOpt(base.inventory),
      ppe: scaleOpt(base.ppe),
      currentAssets: scaleOpt(base.currentAssets),
      nonCurrentAssets: scaleOpt(base.nonCurrentAssets),
      currentLiabilities: scaleOpt(base.currentLiabilities),
      nonCurrentLiabilities: scaleOpt(base.nonCurrentLiabilities),
    }
  })

  const quarterlyCash: CashFlowRow[] = QUARTERLY_PERIODS.map((period, idx) => {
    const base = annualCash[0]
    const factor = 0.25 * (1 + (0.05 - idx * 0.02))
    const operating = r1(base.operating * factor)
    const investing = r1(base.investing * factor)
    const financing = r1(base.financing * factor)
    const cashBegin = base.cashBegin * (1 + idx * 0.03)
    return {
      period,
      operating,
      investing,
      financing,
      netChange: r1(operating + investing + financing),
      cashBegin: r1(cashBegin),
      cashEnd: r1(cashBegin + operating + investing + financing),
    }
  })

  const generatedPerformance: Record<PriceRangeKey, number> = {
    '1D': company.change,
    '1W': r2(company.change * 1.9 + (rand() - 0.4) * 3),
    '1M': r2(company.change * 3.1 + (rand() - 0.4) * 7),
    '3M': r2(company.revenueGrowth * 0.35 + (rand() - 0.5) * 9),
    '6M': r2(company.revenueGrowth * 0.6 + (rand() - 0.5) * 12),
    '1Y': r2(company.revenueGrowth * 1.1 + (rand() - 0.45) * 16),
    '3Y': r2(company.revenueGrowth * 2.4 + (rand() - 0.35) * 25),
    '5Y': r2(company.revenueGrowth * 3.8 + (rand() - 0.3) * 38),
  }
  const performance = { ...generatedPerformance, ...(REAL_PERFORMANCE[company.ticker] ?? {}) }

  const rangeCounts: Record<PriceRangeKey, number> = {
    '1D': 24,
    '1W': 7,
    '1M': 22,
    '3M': 13,
    '6M': 26,
    '1Y': 12,
    '3Y': 12,
    '5Y': 20,
  }

  const generatedPriceSeries = Object.fromEntries(
    (Object.keys(performance) as PriceRangeKey[]).map((key) => {
      const len = rangeCounts[key]
      const start = company.price / (1 + performance[key] / 100)
      const pr = createPrng(hashSeed(company.ticker + key))
      return [
        key,
        Array.from({ length: len }, (_, i) => {
          const progress = i / (len - 1)
          const value = start + (company.price - start) * progress + (pr() - 0.5) * company.price * 0.02
          return {
            t:
              key === '1D'
                ? `${String(10 + Math.floor((i * 5) / 24)).padStart(2, '0')}:${String((i * 25) % 60).padStart(2, '0')}`
                : `${i + 1}`,
            price: r2(value),
          }
        }),
      ]
    })
  ) as Record<PriceRangeKey, { t: string; price: number }[]>
  const priceSeries = {
    ...generatedPriceSeries,
    ...(REAL_PRICE_SERIES[company.ticker] ?? {}),
  }

  const disclosures = buildDisclosures(company, rand)

  const dividends: DividendRecord[] = company.dividend
    ? [2025, 2024, 2023, 2022].map((year, idx) => {
        const perShare = r2((company.price * (company.dividend / 100)) / 1.08 ** idx)
        return {
          year,
          announced: `${year + 1}-03-1${(idx % 5) + 1}`,
          recordDate: `${year + 1}-04-0${(idx % 8) + 1}`,
          distribution: `${year + 1}-04-2${(idx % 8) + 1}`,
          type: idx === 1 ? 'Interim Cash' : 'Cash',
          perShare,
          total: r1(perShare * shares),
          status: idx === 0 ? 'Approved' : 'Distributed',
        }
      })
    : []

  const h = hashSeed(company.ticker)
  const holderNames = [
    ['Founding family holding', 'Strategic investor'],
    ['Sovereign investment arm', 'Regional strategic partner'],
    ['Institutional asset manager', 'Pension fund'],
  ][h % 3]

  const pct1 = r1(18 + rand() * 24)
  const pct2 = r1(8 + rand() * 12)
  const pct3 = r1(4 + rand() * 7)

  const shareholders: ShareholderRecord[] = [
    {
      name: `${holderNames[0]} — ${company.ticker}`,
      shares: r1((shares * pct1) / 100),
      pct: pct1,
      change: r2((rand() - 0.5) * 1.6),
      asOf: '2026-06-30',
    },
    {
      name: holderNames[1],
      shares: r1((shares * pct2) / 100),
      pct: pct2,
      change: r2((rand() - 0.6) * 1.2),
      asOf: '2026-06-30',
    },
    {
      name: 'Institutional investors (aggregate)',
      shares: r1((shares * pct3) / 100),
      pct: pct3,
      change: r2((rand() - 0.5) * 0.9),
      asOf: '2026-06-30',
    },
  ]

  const peers = COMPANIES.filter(
    (c) => c.sector === company.sector && c.ticker !== company.ticker
  )
    .slice(0, 3)
    .map((c) => c.ticker)

  return {
    company,
    detailedStatements: detailed,
    profile: {
      isin: `EGS${(h % 90000) + 10000}C0${(h % 9) + 1}`,
      listingDate: `${1995 + (h % 25)}-0${(h % 9) + 1}-1${h % 9}`,
      fiscalYearEnd: '31 December',
      sharesOutstanding: r1(shares),
      freeFloat,
      employees: detailed ? 800 + (h % 14000) : undefined,
      auditor: detailed
        ? ['KPMG Hazem Hassan', 'Mazars Mostafa Shawki', 'BDO Khaled & Co', 'Grant Thornton Egypt'][
            h % 4
          ]
        : undefined,
      website: `www.${company.ticker.toLowerCase()}.com.eg`,
      ir: detailed
        ? {
            address: 'Cairo, Arab Republic of Egypt',
            email: `ir@${company.ticker.toLowerCase()}.com.eg`,
            phone: `+20 2 ${2000 + (h % 7999)} ${1000 + (h % 8999)}`,
            website: `www.${company.ticker.toLowerCase()}.com.eg/investor-relations`,
          }
        : {},
    },
    quote: {
      volume: company.volume,
      marketCap: company.marketCap,
      sharesOutstanding: r1(shares),
      freeFloat,
      high52: r2(company.price * (1.14 + rand() * 0.22)),
      low52: r2(company.price * (0.62 + rand() * 0.16)),
      eps: r2(netIncomeBase / shares),
      avgVolume: Math.round(company.volume * (0.8 + rand() * 0.5)),
    },
    performance,
    priceSeries,
    annual: {
      periods: ANNUAL_PERIODS,
      balance: annualBalance,
      income: annualIncome,
      cash: annualCash,
    },
    quarterly: {
      periods: QUARTERLY_PERIODS,
      balance: quarterlyBalance,
      income: quarterlyIncome,
      cash: quarterlyCash,
    },
    disclosures,
    dividends,
    shareholders,
    ownership: {
      freeFloat,
      foreign: r1(4 + rand() * 18),
      management: r1(1 + rand() * 6),
      institutional: r1(15 + rand() * 25),
    },
    peers,
  }
}

const intelCache = new Map<string, CompanyIntel>()

export function getCompanyIntel(ticker: string): CompanyIntel | undefined {
  const key = ticker.toUpperCase()
  const company = COMPANIES.find((c) => c.ticker === key)
  if (!company) return undefined
  if (!intelCache.has(key)) {
    intelCache.set(key, buildCompanyIntel(company))
  }
  return intelCache.get(key)
}

export function getAllCompanyIntel(): CompanyIntel[] {
  return COMPANIES.map((c) => getCompanyIntel(c.ticker)!).filter(Boolean)
}

export function getAllDisclosures(): Disclosure[] {
  return getAllCompanyIntel()
    .flatMap((i) => i.disclosures)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getDisclosureById(id: string): Disclosure | undefined {
  return getAllDisclosures().find((d) => d.id === id)
}

export function getSectorBenchmarks(sector: string) {
  const peers = COMPANIES.filter((c) => c.sector === sector)
  const avg = (fn: (c: Company) => number) =>
    r2(peers.reduce((sum, c) => sum + fn(c), 0) / (peers.length || 1))
  return {
    pe: avg((c) => c.pe),
    pb: avg((c) => c.pb),
    roe: avg((c) => c.roe),
    roa: avg((c) => c.roa),
    revenueGrowth: avg((c) => c.revenueGrowth),
    epsGrowth: avg((c) => c.epsGrowth),
    dividend: avg((c) => c.dividend),
    debtEquity: avg((c) => c.debtEquity),
    marketCap: avg((c) => c.marketCap),
  }
}

export const fmt = {
  money: (v?: number) =>
    v === undefined || Number.isNaN(v)
      ? '—'
      : v.toLocaleString('en-US', { maximumFractionDigits: 1 }),
  pct: (v?: number) =>
    v === undefined || Number.isNaN(v) ? '—' : `${v > 0 ? '+' : ''}${v.toFixed(2)}%`,
  x: (v?: number) => (v === undefined ? '—' : `${v.toFixed(1)}x`),
  yoy: (cur?: number, prev?: number) =>
    cur === undefined || prev === undefined || !prev
      ? undefined
      : Math.round(((cur - prev) / Math.abs(prev)) * 1000) / 10,
}
