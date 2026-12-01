export type NewsSentiment = 'bullish' | 'bearish' | 'neutral'
export type NewsImpact = 'high' | 'medium' | 'low'
export type NewsClassification = 'official_disclosure' | 'macro_estimate' | 'market_news'

export interface NewsItem {
  id: string
  ticker: string
  companyName: string
  companyNameAr: string
  title: string
  titleAr: string
  summary: string
  summaryAr: string
  sentiment: NewsSentiment
  impact: NewsImpact
  aiTakeaway: string
  aiTakeawayAr: string
  date: string
  source: string
  readMinutes: number
  classification: NewsClassification
  sample: boolean
  provenance: {
    name: string
    nameEn: string
    sourceDate: string
    referenceNumber?: string
    sourceUrl?: string
  }
  topics: ('earnings' | 'fx')[]
  tiers: {
    factText: string
    factTextAr: string
    analyticalImpact: string
    analyticalImpactAr: string
    indicativeEstimate?: string
    indicativeEstimateAr?: string
  }
}

const RAW_NEWS = [
  {
    id: 'news-1',
    ticker: 'COMI',
    companyName: 'Commercial International Bank - Egypt (CIB)',
    companyNameAr: 'البنك التجاري الدولي - مصر (سي آي بي)',
    title: 'CIB posts a jump in quarterly net profit as net interest margin (NIM) improves',
    titleAr: 'التجاري الدولي: قفزة في صافي الأرباح الفصلية مع تحسن هوامش الفائدة الصافية',
    summary:
      'Strong demand in corporate credit, trade finance and digital transaction banking drove quarterly operating earnings above consensus.',
    summaryAr:
      'طلب قوي على الائتمان التجاري وتمويل التجارة والخدمات المصرفية الرقمية يقود الأرباح التشغيلية الفصلية لتجاوز التوقعات.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Strong placements protect the bank from cost of funds, and a high capital adequacy ratio supports generous cash dividends that lift institutional confidence.',
    aiTakeawayAr:
      'قوة توظيفات البنك تحميه من تكلفة الأموال، ومعدل كفاية رأس المال المرتفع يدعم توزيعات نقدية سخية تعزز ثقة المؤسسات.',
    date: '2026-11-29',
    source: 'Stockscene Intelligence / EGX Disclosures',
    readMinutes: 3,
  },
  {
    id: 'news-2',
    ticker: 'ORAS',
    companyName: 'Orascom Construction PLC',
    companyNameAr: 'أوراسكوم كونستراكشون بي إل سي',
    title: 'Orascom Construction adds USD 580M in US data center and MENA renewable awards',
    titleAr: 'أوراسكوم كونستراكشون تضيف عقوداً بقيمة 580 مليون دولار بمراكز البيانات والطاقة المتجددة',
    summary:
      'Consolidated backlog continues expanding across US commercial/data center projects and MENA infrastructure.',
    summaryAr:
      'استمرار توسع حجم الأعمال المتعاقد عليها في مراكز البيانات الأمريكية ومشروعات البنية التحتية بالشرق الأوسط.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'USD-denominated reporting and hard-currency backlog make ORAS a direct FX hedge with sustainable USD dividends.',
    aiTakeawayAr:
      'القوائم المالية والتوزيعات المقومة بالدولار وحجم الأعمال الدولي تجعل السهم تحوطاً مباشراً ضد تقلبات العملة.',
    date: '2026-11-29',
    source: 'Company Disclosure',
    readMinutes: 3,
  },
  {
    id: 'news-3',
    ticker: 'ABUK',
    companyName: 'Abu Qir Fertilizers and Chemical Industries',
    companyNameAr: 'أبوقير للأسمدة والصناعات الكيماوية',
    title: 'Abu Qir Fertilizers: steady natural gas supply to plants and stable global urea demand',
    titleAr: 'أبوقير للأسمدة: انتظام إمدادات الغاز الطبيعي للمصانع واستقرار الطلب العالمي على اليوريا',
    summary:
      "Steady natural gas supply to the company's plants and stable global demand for urea.",
    summaryAr: 'انتظام إمدادات الغاز الطبيعي لمصانع الشركة واستقرار الطلب العالمي على اليوريا.',
    sentiment: 'bullish' as const,
    impact: 'medium' as const,
    aiTakeaway:
      'Keeps operating margins high and supports continued export cash flows in US dollars.',
    aiTakeawayAr: 'يحافظ على هوامش الربح التشغيلية العالية ويضمن استمرار التدفقات التصديرية الدولارية.',
    date: '2026-11-29',
    source: 'EGX Disclosures',
    readMinutes: 2,
  },
  {
    id: 'news-4',
    ticker: 'TMGH',
    companyName: 'Talaat Moustafa Group Holding',
    companyNameAr: 'مجموعة طلعت مصطفى القابضة',
    title: 'TMG Reports Record Hospitality & Regional Presales Backlog of EGP 240B',
    titleAr: 'طلعت مصطفى تسجل مبيعات وحجوزات قياسية بقيمة 240 مليار جنيه بدعم التوسع الإقليمي والفنادق',
    summary:
      'Strong pre-sales velocity in SouthMED and Banan Riyadh secures predictable multi-year revenue recognition and USD cash generation.',
    summaryAr:
      'تسارع وتيرة المبيعات في ساوث ميد وبنان الرياض يضمن وضوح الإيرادات لسنوات وتدفقات نقدية بالعملة الصعبة.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Secures multi-year forward revenue visibility; foreign-currency inflows form a structural re-rating foundation for equity value.',
    aiTakeawayAr:
      'يؤمن وضوح الإيرادات لأكثر من 4 سنوات؛ التدفقات الدولارية توفر أساساً قوياً لإعادة تقييم السهم إيجابياً.',
    date: '2026-11-26',
    source: 'Company Press Release',
    readMinutes: 4,
  },
  {
    id: 'news-5',
    ticker: 'HRHO',
    companyName: 'EFG Holding',
    companyNameAr: 'مجموعة إي إف جي القابضة',
    title: 'EFG Holding posts strong GCC advisory fees alongside Valu & BANK NXT expansion',
    titleAr: 'مجموعة إي إف جي القابضة تحقق نمواً قوياً في رسوم الاستشارات الخليجية وتوسع فاليو وبنك نكست',
    summary:
      'Regional equity capital markets activity and consumer finance volume lifted consolidated operating revenue across all three platforms.',
    summaryAr:
      'نشاط أسواق المال الخليجية ونمو محفظة التمويل الاستهلاكي يرفعان الإيرادات التشغيلية المجمعة عبر المنصات الثلاث.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Hard-currency GCC brokerage/IB fees provide an FX buffer while NBFI lending growth supports multiple re-rating.',
    aiTakeawayAr:
      'الرسوم الخليجية بالعملة الصعبة تدعم التحوط الدولاري بينما يعزز نمو التمويل غير المصرفي إعادة تقييم السهم.',
    date: '2026-11-24',
    source: 'Stockscene Intelligence',
    readMinutes: 3,
  },
  {
    id: 'news-6',
    ticker: 'FWRY',
    companyName: 'Fawry for Banking Technology and Electronic Payments',
    companyNameAr: 'فوري لتكنولوجيا البنوك والمدفوعات الإلكترونية',
    title: 'Fawry Digital POS Gross Transaction Volume and Microfinance Portfolio Surge',
    titleAr: 'فوري تسجل طفرة في حجم معاملات نقاط البيع ونمو محفظة التمويل متناهي الصغر',
    summary:
      'Annual throughput across merchant network tops 1.8B transactions, while enterprise API services show strong adoption.',
    summaryAr:
      'إجمالي المعاملات عبر شبكة التجار يتجاوز 1.8 مليار معاملة مع نمو ملحوظ في خدمات الشركات والربط الإلكتروني.',
    sentiment: 'bullish' as const,
    impact: 'medium' as const,
    aiTakeaway:
      'Operating leverage in financial services and higher-yield lending expand net margins faster than gross top-line volumes.',
    aiTakeawayAr:
      'الرافعة التشغيلية وخدمات الإقراض ذات العائد المرتفع تسرعان نمو صافي الربح مقارنة بنمو إجمالي المعاملات.',
    date: '2026-11-21',
    source: 'Fintech Watch',
    readMinutes: 2,
  },
  {
    id: 'news-7',
    ticker: 'EFID',
    companyName: 'Edita Food Industries',
    companyNameAr: 'إيديتا للصناعات الغذائية',
    title: 'Edita expands regional snack exports and sustains margins through tiered pricing',
    titleAr: 'إيديتا توسع صادرات الأغذية الخفيفة وتحافظ على الهوامش عبر التسعير المرن',
    summary:
      'Strong volume recovery in cakes and croissants alongside higher export contribution supported double-digit top-line growth.',
    summaryAr:
      'تعافي أحجام مبيعات الكيك والكرواسون مع نمو مساهمة الصادرات يدعمان نمواً قوياً في الإيرادات.',
    sentiment: 'bullish' as const,
    impact: 'medium' as const,
    aiTakeaway:
      'Brand leadership and agile pack-size strategy protect profitability against raw-material inflation.',
    aiTakeawayAr: 'قوة العلامات التجارية ومرونة الأحجام السعرية تحميان الربحية ضد تضخم المدخلات.',
    date: '2026-11-19',
    source: 'Consumer Sector Brief',
    readMinutes: 2,
  },
  {
    id: 'news-8',
    ticker: 'MACRO',
    companyName: 'Egypt Macro & Monetary Policy',
    companyNameAr: 'الاقتصاد الكلي والسياسة النقدية المصرية',
    title: 'CBE Corridor Steady as Sovereign Yield Curve Moderates Ahead of T-Bill Auction',
    titleAr: 'استقرار كوريدور البنك المركزي مع هدوء منحنى عوائد أذون الخزانة قبل العطاء الجديد',
    summary:
      'Disinflationary signals provide medium-term headroom for monetary easing and equity valuation expansion on the EGX.',
    summaryAr:
      'تباطؤ التضخم يمنح مساحة متوسطة الأجل للتيسير النقدي وتحسن مضاعفات التقييم في البورصة المصرية.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Lower forward discount rates (WACC) support re-rating across real estate, fintech, and consumer names.',
    aiTakeawayAr: 'انخفاض معدلات الخصم المستقبلي يدعم إعادة تقييم أسهم العقارات والتكنولوجيا المالية والأغذية.',
    date: '2026-11-28',
    source: 'Macro Intelligence Desk',
    readMinutes: 3,
  },
]

const FX_TICKERS = ['ORAS', 'ABUK', 'MFPC', 'TMGH', 'HRHO']

function deriveTopics(item: (typeof RAW_NEWS)[number]): ('earnings' | 'fx')[] {
  const topics: ('earnings' | 'fx')[] = []
  if (/earnings|profit|net interest|results|fees|margins/i.test(`${item.title} ${item.summary}`)) {
    topics.push('earnings')
  }
  if (
    FX_TICKERS.includes(item.ticker.toUpperCase()) ||
    /currency|FX|dollar|export|USD/i.test(`${item.title} ${item.summary} ${item.aiTakeaway}`)
  ) {
    topics.push('fx')
  }
  return topics
}

export const MARKET_NEWS: NewsItem[] = RAW_NEWS.map((item) => ({
  ...item,
  classification:
    item.ticker.toUpperCase() === 'MACRO' ? ('macro_estimate' as const) : ('market_news' as const),
  sample: true,
  provenance: {
    name: item.source,
    nameEn: item.source,
    sourceDate: item.date,
  },
  topics: deriveTopics(item),
  tiers: {
    factText: item.summary,
    factTextAr: item.summaryAr,
    analyticalImpact: item.aiTakeaway,
    analyticalImpactAr: item.aiTakeawayAr,
  },
})).sort((a, b) => b.date.localeCompare(a.date))

export function getNewsById(id: string): NewsItem | undefined {
  return MARKET_NEWS.find((n) => n.id === id)
}

export function getNewsForTicker(ticker: string): NewsItem[] {
  const upper = ticker.trim().toUpperCase()
  return MARKET_NEWS.filter((n) => n.ticker.toUpperCase() === upper)
}
