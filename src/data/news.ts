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
    companyName: 'Commercial International Bank',
    companyNameAr: 'البنك التجاري الدولي',
    title: 'CIB Expands Corporate Loan Portfolio with 18% Net Interest Margin Expansion',
    titleAr: 'البنك التجاري الدولي يوسع محفظة قروض الشركات مع نمو هامش الفائدة بنسبة 18%',
    summary:
      'Strong demand in corporate credit, trade finance and digital transaction banking drove quarterly operating earnings above consensus.',
    summaryAr:
      'طلب قوي على الائتمان التجاري وتمويل التجارة والخدمات المصرفية الرقمية يقود الأرباح التشغيلية الفصلية لتجاوز التوقعات.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Direct catalyst for ROE expansion above 32%; high Tier-1 capital adequacy shields against localized rate cycle shifts.',
    aiTakeawayAr:
      'محفز مباشر لارتفاع العائد على حقوق الملكية فوق 32%؛ كفاية رأس المال المرتفعة تحمي السهم من تقلبات الفائدة.',
    date: '2026-09-24',
    source: 'Stockscene Intelligence / EGX Disclosures',
    readMinutes: 3,
  },
  {
    id: 'news-2',
    ticker: 'TMGH',
    companyName: 'Talaat Moustafa Group',
    companyNameAr: 'مجموعة طلعت مصطفى القابضة',
    title: 'TMG Reports Record Hospitality & Regional Presales Backlog of EGP 240B',
    titleAr:
      'طلعت مصطفى تسجل مبيعات وحجوزات قياسية بقيمة 240 مليار جنيه بدعم التوسع الإقليمي والفنادق',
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
    date: '2026-09-23',
    source: 'Company Press Release',
    readMinutes: 4,
  },
  {
    id: 'news-3',
    ticker: 'SWDY',
    companyName: 'Elsewedy Electric',
    companyNameAr: 'السويدي إليكتريك',
    title:
      'Elsewedy Secures Grid Modernization and Renewable Transmission Contracts Across GCC & Africa',
    titleAr: 'السويدي إليكتريك تقتنص عقود تحديث شبكات ونقل طاقة متجددة في الخليج وأفريقيا',
    summary:
      'New contracted backlog additions reach USD 620M across high-voltage cables, substations and regional EPC infrastructure.',
    summaryAr:
      'إضافة تعاقدات جديدة بقيمة 620 مليون دولار تشمل كابلات الضغط العالي ومحطات المحولات والمقاولات المتخصصة.',
    sentiment: 'bullish' as const,
    impact: 'medium' as const,
    aiTakeaway:
      'Geographic diversification of revenues and high-margin export contracts safeguard double-digit EBITDA margin resilience.',
    aiTakeawayAr:
      'تنوع الإيرادات جغرافياً وعقود التصدير ذات الهامش المرتفع تدعم صمود هوامش الأرباح التشغيلية حتى نهاية 2027.',
    date: '2026-09-22',
    source: 'MENA Energy Feed',
    readMinutes: 3,
  },
  {
    id: 'news-4',
    ticker: 'FWRY',
    companyName: 'Fawry Banking & Payment',
    companyNameAr: 'فوري لتكنولوجيا البنوك والمدفوعات',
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
    date: '2026-09-21',
    source: 'Fintech Watch',
    readMinutes: 2,
  },
  {
    id: 'news-5',
    ticker: 'EAST',
    companyName: 'Eastern Company',
    companyNameAr: 'الشرقية - إيسترن كومباني',
    title:
      'Eastern Company Stabilizes Production After Securing Raw Tobacco Strategic Stockpiles',
    titleAr: 'الشرقية للدخان ترفع معدلات التشغيل بعد تأمين مخزون استراتيجي من التبغ الخام',
    summary:
      'Factory utilization returns to optimal capacity with dynamic pricing tiers absorbing legislative excise revisions.',
    summaryAr:
      'استقرار كفاءة التشغيل الصناعي مع تطبيق تعديلات سعرية مرنة تستوعب الشرائح الضريبية الرسمية.',
    sentiment: 'neutral' as const,
    impact: 'medium' as const,
    aiTakeaway:
      'Preserves defensive cash generation and high dividend yield profile (~11-13%) while capping operational downside.',
    aiTakeawayAr:
      'يحافظ على تدفقات نقدية دفاعية وتوزيعات أرباح مجزية (~11-13%) ويحد من مخاطر انكماش الهوامش.',
    date: '2026-09-20',
    source: 'Market Disclosures',
    readMinutes: 2,
  },
  {
    id: 'news-6',
    ticker: '2222',
    companyName: 'Saudi Aramco',
    companyNameAr: 'أرامكو السعودية',
    title: 'Saudi Aramco Boosts Global Downstream Integration and Liquid-to-Chemicals Strategy',
    titleAr:
      'أرامكو السعودية تعزز التكامل في قطاع التكرير والتسويق واستراتيجية تحويل السوائل إلى كيماويات',
    summary:
      'High-efficiency refining joint ventures and stable dividend distributions support long-term regional energy leadership.',
    summaryAr:
      'مشاريع التكرير المشتركة والتوزيعات النقدية المستقرة تدعم الريادة الإقليمية في قطاع الطاقة على المدى الطويل.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Robust Free Cash Flow shields dividend commitments; chemicals integration increases long-term margin durability.',
    aiTakeawayAr:
      'التدفق النقدي الحر القوي يضمن استدامة التوزيعات النقدية، والتوسع الكيميائي يعزز متانة الهوامش طويلة الأجل.',
    date: '2026-09-23',
    source: 'Tadawul & Regional Wire',
    readMinutes: 4,
  },
  {
    id: 'news-7',
    ticker: 'AAPL',
    companyName: 'Apple Inc.',
    companyNameAr: 'أبل',
    title: 'Apple Expands On-Device AI Services and Subscription Services Revenue Growth',
    titleAr: 'أبل توسع خدمات الذكاء الاصطناعي المدمجة بالأجهزة وتسارع نمو إيرادات الاشتراكات',
    summary:
      'Services segment gross margins top 74% as recurring ecosystem monetization balances global device replacement cycles.',
    summaryAr:
      'هوامش قطاع الخدمات تتجاوز 74% مع استمرار تحقيق الدخل المتكرر من قاعدة الأجهزة النشطة عالمياً.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Recurring high-margin services revenue drives sustained operating cash flows and aggressive capital return programs.',
    aiTakeawayAr:
      'إيرادات الخدمات المتكررة ذات الهوامش المرتفعة تدعم استمرار التدفقات النقدية القوية وبرامج إعادة شراء الأسهم.',
    date: '2026-09-22',
    source: 'Global Tech Brief',
    readMinutes: 3,
  },
  {
    id: 'news-8',
    ticker: 'MACRO',
    companyName: 'Global Macro & Monetary Policy',
    companyNameAr: 'الاقتصاد الكلي والسياسة النقدية العالمية',
    title: 'Regional Central Banks Align Policy Stance as Sovereign Yield Curves Flatten',
    titleAr: 'البنوك المركزية الإقليمية توازن السياسة النقدية مع استقرار منحنيات عوائد السندات',
    summary:
      'Disinflationary trends in regional economies provide headroom for targeted liquidity enhancements in capital markets.',
    summaryAr:
      'تباطؤ التضخم في الاقتصادات الإقليمية يتيح مساحة لتحفيز السيولة الموجهة لأسواق رأس المال.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Declining benchmark rates lower equity discount rates (WACC), driving multiple expansion across high-quality asset classes.',
    aiTakeawayAr:
      'انخفاض أسعار الفائدة يخفض معدل الخصم (WACC)، مما يمهد لارتفاع مضاعفات تقييم الشركات ذات الجودة العالية.',
    date: '2026-09-24',
    source: 'Macro Intelligence Desk',
    readMinutes: 4,
  },
  {
    id: 'news-9',
    ticker: 'COMI',
    companyName: 'Commercial International Bank',
    companyNameAr: 'البنك التجاري الدولي',
    title: 'CIB posts a jump in quarterly net profit as net interest margin (NIM) improves',
    titleAr: 'التجاري الدولي: قفزة في صافي الأرباح الفصلية مع تحسن هوامش الفائدة الصافية',
    summary: 'A jump in quarterly net profit alongside improving net interest margins (NIM).',
    summaryAr: 'قفزة في صافي الأرباح الفصلية مع تحسن هوامش الفائدة الصافية (NIM).',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      'Strong placements protect the bank from cost of funds, and a high capital adequacy ratio supports generous cash dividends that lift institutional confidence.',
    aiTakeawayAr:
      'قوة توظيفات البنك تحميه من تكلفة الأموال، ومعدل كفاية رأس المال المرتفع يدعم توزيعات نقدية سخية تعزز ثقة المؤسسات.',
    date: '2026-11-29',
    source: 'Illustrative sample (supplied example)',
    readMinutes: 2,
  },
  {
    id: 'news-10',
    ticker: 'SWDY',
    companyName: 'Elsewedy Electric',
    companyNameAr: 'السويدي إليكتريك',
    title:
      'Elsewedy signs new energy export contracts in Africa and the Gulf worth over USD 150M',
    titleAr:
      'السويدي إليكتريك توقع حزمة عقود تصديرية جديدة للطاقة في إفريقيا والخليج بقيمة تتجاوز 150 مليون دولار',
    summary:
      'A package of new energy export contracts in Africa and the Gulf worth over USD 150 million.',
    summaryAr: 'توقيع حزمة عقود تصديرية جديدة للطاقة في إفريقيا والخليج بقيمة تتجاوز 150 مليون دولار.',
    sentiment: 'bullish' as const,
    impact: 'high' as const,
    aiTakeaway:
      "65% of the company's revenue is export revenue in hard currency, which makes the stock a textbook hedge against local exchange-rate swings.",
    aiTakeawayAr:
      '65% من إيرادات الشركة تصديرية بالعملة الصعبة، ما يجعل السهم تحوطاً نموذجياً ضد تقلبات سعر الصرف المحلي.',
    date: '2026-11-29',
    source: 'Illustrative sample (supplied example)',
    readMinutes: 2,
  },
  {
    id: 'news-11',
    ticker: 'ABUK',
    companyName: 'Abu Qir Fertilizers',
    companyNameAr: 'أبو قير للأسمدة',
    title:
      'Abu Qir Fertilizers: steady natural gas supply to plants and stable global urea demand',
    titleAr: 'أبو قير للأسمدة: انتظام إمدادات الغاز الطبيعي للمصانع واستقرار الطلب العالمي على اليوريا',
    summary:
      "Steady natural gas supply to the company's plants and stable global demand for urea.",
    summaryAr: 'انتظام إمدادات الغاز الطبيعي لمصانع الشركة واستقرار الطلب العالمي على اليوريا.',
    sentiment: 'bullish' as const,
    impact: 'medium' as const,
    aiTakeaway:
      'Keeps operating margins high and supports continued export cash flows in dollars.',
    aiTakeawayAr: 'يحافظ على هوامش الربح التشغيلية العالية ويضمن استمرار التدفقات التصديرية الدولارية.',
    date: '2026-11-29',
    source: 'Illustrative sample (supplied example)',
    readMinutes: 2,
  },
]

const FX_TICKERS = ['SWDY', 'ABUK', 'TMGH', 'EAST']

function deriveTopics(item: (typeof RAW_NEWS)[number]): ('earnings' | 'fx')[] {
  const topics: ('earnings' | 'fx')[] = []
  if (/earnings|profit|net interest|results/i.test(`${item.title} ${item.summary}`)) {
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
