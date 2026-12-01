import { COMPANIES, MARKET_INDICES, type Company } from './market'

export interface MacroDrivers {
  rate: number // bps (-100 to +100)
  oil: number // % (-25 to +25)
  usd: number // % (-5 to +8)
}

export interface MacroScenarioPreset {
  id: string
  name: string
  nameAr: string
  summary: string
  summaryAr: string
  drivers: MacroDrivers
}

export const MACRO_SCENARIOS: MacroScenarioPreset[] = [
  {
    id: 'hike',
    name: 'Fed hikes 50 bps',
    nameAr: 'الفيدرالي يرفع الفائدة 50 نقطة أساس',
    summary: 'Tighter global liquidity, stronger dollar, pressure on long-duration growth names.',
    summaryAr: 'سيولة عالمية أضيق ودولار أقوى وضغط على أسهم النمو طويلة الأجل.',
    drivers: { rate: 50, oil: -3, usd: 2.5 },
  },
  {
    id: 'cut',
    name: 'Fed cuts 50 bps',
    nameAr: 'الفيدرالي يخفض الفائدة 50 نقطة أساس',
    summary:
      'Easier financial conditions, weaker dollar, risk appetite returns to growth and real estate.',
    summaryAr: 'أوضاع تمويلية أيسر ودولار أضعف وعودة الإقبال على النمو والعقارات.',
    drivers: { rate: -50, oil: 4, usd: -2 },
  },
  {
    id: 'oil-spike',
    name: 'Brent spikes +15%',
    nameAr: 'قفزة خام برنت +15%',
    summary:
      'Energy windfall for Gulf petrochemicals, margin squeeze for industrial and transport importers.',
    summaryAr: 'مكاسب للطاقة والبتروكيماويات الخليجية وضغط على هوامش الصناعة والمستوردين.',
    drivers: { rate: 15, oil: 15, usd: 0.8 },
  },
  {
    id: 'oil-slump',
    name: 'Brent slumps -12%',
    nameAr: 'تراجع خام برنت -12%',
    summary:
      'Disinflation relief for importers, revenue hit across petrochemicals and energy-linked budgets.',
    summaryAr: 'انحسار تضخمي يريح المستوردين وضربة لإيرادات البتروكيماويات والموازنات النفطية.',
    drivers: { rate: -10, oil: -12, usd: -0.5 },
  },
  {
    id: 'dollar-surge',
    name: 'Dollar surge +4%',
    nameAr: 'موجة صعود للدولار +4%',
    summary: 'FX pressure on frontier markets, imported-input costs rise, foreign flows slow.',
    summaryAr: 'ضغط على أسعار الصرف في الأسواق الناشئة وارتفاع كلفة المستلزمات وتباطؤ التدفقات الأجنبية.',
    drivers: { rate: 20, oil: -2, usd: 4 },
  },
  {
    id: 'ai-capex',
    name: 'AI capex boom',
    nameAr: 'طفرة إنفاق على الذكاء الاصطناعي',
    summary:
      'Technology earnings upgrade cycle lifts US indices and regional digital-payment names.',
    summaryAr: 'دورة تحسّن أرباح التكنولوجيا ترفع المؤشرات الأمريكية وشركات المدفوعات الرقمية إقليمياً.',
    drivers: { rate: 10, oil: 2, usd: 0.5 },
  },
]

const SECTOR_SENSITIVITY: Record<string, MacroDrivers> = {
  Banks: { rate: 0.9, oil: 0.05, usd: 0.15 },
  'Non-Bank Financial Services': { rate: -1.4, oil: -0.05, usd: -0.25 },
  'Real Estate': { rate: -2.0, oil: -0.05, usd: -0.45 },
  'Basic Resources': { rate: -0.35, oil: 0.75, usd: 0.65 },
  'Telecom, Media & Information Technology': { rate: -0.7, oil: -0.1, usd: -0.3 },
  'Contracting & Construction Engineering': { rate: -0.5, oil: 0.15, usd: 0.55 },
  'Food, Beverages & Tobacco': { rate: -0.6, oil: -0.25, usd: -0.35 },
}

const INDEX_SENSITIVITY: Record<string, MacroDrivers> = {
  'S&P 500': { rate: -1.3, oil: -0.08, usd: -0.25 },
  'Nasdaq 100': { rate: -2.1, oil: -0.05, usd: -0.4 },
  'Dow Jones': { rate: -0.9, oil: -0.12, usd: -0.2 },
  'EGX 30': { rate: -1.0, oil: -0.18, usd: -0.75 },
  TASI: { rate: -0.8, oil: 0.55, usd: 0.1 },
}

const DEFAULT_SENSITIVITY: MacroDrivers = { rate: -1, oil: 0, usd: -0.3 }

function computeImpact(sens: MacroDrivers, drivers: MacroDrivers): number {
  return (drivers.rate / 50) * sens.rate + (drivers.oil / 10) * sens.oil + (drivers.usd / 2) * sens.usd
}

export function simulateIndexImpacts(drivers: MacroDrivers) {
  return MARKET_INDICES.map((idx) => ({
    name: idx.name,
    nameAr: idx.name,
    region: idx.region,
    regionAr: idx.regionAr,
    impact: +computeImpact(INDEX_SENSITIVITY[idx.name] ?? DEFAULT_SENSITIVITY, drivers).toFixed(2),
  }))
}

export function simulateSectorImpacts(drivers: MacroDrivers) {
  const sectors = new Map<string, string>()
  COMPANIES.forEach((c) => sectors.set(c.sector, c.sectorAr))
  return [...sectors.entries()]
    .map(([name, nameAr]) => ({
      name,
      nameAr,
      impact: +computeImpact(SECTOR_SENSITIVITY[name] ?? DEFAULT_SENSITIVITY, drivers).toFixed(2),
    }))
    .sort((a, b) => b.impact - a.impact)
}

export interface StockImpact {
  company: Company
  impact: number
  fair: number
}

export function simulateStockImpacts(drivers: MacroDrivers): StockImpact[] {
  return COMPANIES.map((company) => {
    const base = computeImpact(SECTOR_SENSITIVITY[company.sector] ?? DEFAULT_SENSITIVITY, drivers)
    const leverageBoost = 1 + company.debtEquity * 0.35
    const yieldBuffer = 1 - Math.min(company.dividend, 9) * 0.02
    const impact = +(base * leverageBoost * yieldBuffer).toFixed(2)
    return {
      company,
      impact,
      fair: +(company.price * (1 + impact / 100)).toFixed(2),
    }
  }).sort((a, b) => b.impact - a.impact)
}

export function generateScenarioNarrative(drivers: MacroDrivers, lang: 'en' | 'ar'): string[] {
  const stocks = simulateStockImpacts(drivers)
  const winners = stocks.slice(0, 3)
  const losers = stocks.slice(-3).reverse()
  const indices = simulateIndexImpacts(drivers)
  const bestIdx = [...indices].sort((a, b) => b.impact - a.impact)[0]
  const worstIdx = [...indices].sort((a, b) => a.impact - b.impact)[0]
  const sign = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`

  if (lang === 'ar') {
    return [
      `يفترض هذا السيناريو تحرك الفائدة الأمريكية بمقدار ${drivers.rate} نقطة أساس، وتغير خام برنت ${sign(drivers.oil)}، وتحرك الدولار ${sign(drivers.usd)}.`,
      'قناة الانتقال: تغير الفائدة يعيد تسعير معدل الخصم فيضغط على الأصول طويلة الأجل كالتكنولوجيا والعقارات، بينما تستفيد البنوك من اتساع هامش الفائدة. حركة النفط تنتقل إلى البتروكيماويات الخليجية إيراداً وإلى الصناعة والنقل تكلفةً، وقوة الدولار ترفع كلفة المستلزمات المستوردة وتبطئ تدفقات المحافظ الأجنبية للأسواق الناشئة.',
      `على مستوى المؤشرات، الأفضل أداءً ${bestIdx?.name} بنحو ${sign(bestIdx?.impact ?? 0)} والأضعف ${worstIdx?.name} بنحو ${sign(worstIdx?.impact ?? 0)}.`,
      `أبرز الرابحين: ${winners.map((w) => `${w.company.nameAr} (${sign(w.impact)})`).join('، ')}.`,
      `أكثر المتضررين: ${losers.map((l) => `${l.company.nameAr} (${sign(l.impact)})`).join('، ')}.`,
      'النتائج تقديرية من نموذج حساسية توضيحي لأغراض البحث والعرض وليست توصية استثمارية.',
    ]
  }

  return [
    `This scenario assumes a ${drivers.rate} bps move in the US policy rate, Brent at ${sign(drivers.oil)} and the dollar at ${sign(drivers.usd)}.`,
    'Transmission: the rate move reprices discount rates and pressures long-duration assets such as technology and real estate, while banks capture wider net interest margins. Crude flows through to Gulf petrochemical revenue and to industrial and transport input costs, and a firmer dollar raises imported-input costs and slows foreign portfolio flows into frontier markets.',
    `Across indices, ${bestIdx?.name} leads at ${sign(bestIdx?.impact ?? 0)} while ${worstIdx?.name} lags at ${sign(worstIdx?.impact ?? 0)}.`,
    `Top winners: ${winners.map((w) => `${w.company.name} (${sign(w.impact)})`).join(', ')}.`,
    `Most exposed: ${losers.map((l) => `${l.company.name} (${sign(l.impact)})`).join(', ')}.`,
    'Output comes from an illustrative sensitivity model for research and illustration only, not investment advice.',
  ]
}

export interface CorrelationAsset {
  id: string
  name: string
  nameAr: string
  type: 'macro' | 'index'
}

export const CORRELATION_ASSETS: CorrelationAsset[] = [
  { id: 'brent', name: 'Brent Oil', nameAr: 'خام برنت', type: 'macro' },
  { id: 'dxy', name: 'USD (DXY)', nameAr: 'مؤشر الدولار', type: 'macro' },
  { id: 'us10y', name: 'US 10Y Yield', nameAr: 'عائد السندات الأمريكية', type: 'macro' },
  { id: 'spx', name: 'S&P 500', nameAr: 'إس آند بي 500', type: 'index' },
  { id: 'ndx', name: 'Nasdaq 100', nameAr: 'ناسداك 100', type: 'index' },
  { id: 'tasi', name: 'TASI', nameAr: 'تاسي السعودي', type: 'index' },
  { id: 'egx', name: 'EGX 30', nameAr: 'إيجي إكس 30', type: 'index' },
]

export const CORRELATION_MATRIX: Record<string, Record<string, number>> = {
  brent: { brent: 1, dxy: -0.42, us10y: 0.31, spx: 0.18, ndx: 0.05, tasi: 0.74, egx: -0.22 },
  dxy: { brent: -0.42, dxy: 1, us10y: 0.48, spx: -0.35, ndx: -0.41, tasi: -0.15, egx: -0.68 },
  us10y: { brent: 0.31, dxy: 0.48, us10y: 1, spx: -0.28, ndx: -0.52, tasi: -0.1, egx: -0.31 },
  spx: { brent: 0.18, dxy: -0.35, us10y: -0.28, spx: 1, ndx: 0.91, tasi: 0.38, egx: 0.24 },
  ndx: { brent: 0.05, dxy: -0.41, us10y: -0.52, spx: 0.91, ndx: 1, tasi: 0.29, egx: 0.19 },
  tasi: { brent: 0.74, dxy: -0.15, us10y: -0.1, spx: 0.38, ndx: 0.29, tasi: 1, egx: 0.28 },
  egx: { brent: -0.22, dxy: -0.68, us10y: -0.31, spx: 0.24, ndx: 0.19, tasi: 0.28, egx: 1 },
}

export const CORRELATION_NOTES: Record<string, { en: string; ar: string }> = {
  'brent-tasi': {
    ar: 'ارتباط إيجابي قوي (+0.74): أرباح البتروكيماويات والسيولة الحكومية في الخليج ترتبط عضوياً بأسعار النفط.',
    en: 'Strong positive correlation (+0.74): Gulf petrochemical earnings and fiscal liquidity track oil closely.',
  },
  'dxy-egx': {
    ar: 'ارتباط عكسي حاد (-0.68): صعود الدولار يضغط على العملة المحلية ويزيد كلفة الاستيراد وتكلفة الدين الخارجي.',
    en: 'Strong inverse correlation (-0.68): USD strength pressures local currency and raises imported debt burden.',
  },
  'us10y-ndx': {
    ar: 'ارتباط عكسي ملحوظ (-0.52): ارتفاع عوائد السندات يرفع معدل الخصم ويضغط على تقييمات أسهم التكنولوجيا والنمو.',
    en: 'Moderate inverse correlation (-0.52): Higher discount rates compress multiples on high-duration tech.',
  },
  'spx-ndx': {
    ar: 'ارتباط شبه تام (+0.91): تداخل كبير في مكونات المؤشرين وتأثرهما بنفس دورة السيولة الأمريكية.',
    en: 'Near-perfect correlation (+0.91): Heavy constituent overlap and shared US liquidity cycle.',
  },
  'brent-dxy': {
    ar: 'ارتباط عكسي معتدل (-0.42): تسعير النفط بالدولار يجعل قوته تضغط على الطلب العالمي على الخام.',
    en: 'Moderate inverse correlation (-0.42): Dollar-denominated pricing dampens global crude demand.',
  },
  'brent-us10y': {
    en: 'Oil-driven inflation can lift expected rates and Treasury yields.',
    ar: 'التضخم الناتج عن ارتفاع النفط قد يرفع توقعات الفائدة وعوائد السندات.',
  },
  'brent-spx': {
    en: 'Energy earnings can benefit from oil, while higher input costs offset gains elsewhere.',
    ar: 'تستفيد أرباح الطاقة من النفط، بينما تحد تكاليف المدخلات المرتفعة من مكاسب القطاعات الأخرى.',
  },
  'brent-ndx': {
    en: 'Oil has limited direct exposure to technology; inflation and discount rates create indirect effects.',
    ar: 'التعرض المباشر للتكنولوجيا للنفط محدود؛ ينتقل الأثر بصورة غير مباشرة عبر التضخم ومعدلات الخصم.',
  },
  'brent-egx': {
    en: 'Higher oil can raise import and transport costs, with uneven exposure across Egyptian equities.',
    ar: 'ارتفاع النفط قد يزيد تكاليف الاستيراد والنقل مع تفاوت تعرض الأسهم المصرية.',
  },
  'dxy-us10y': {
    en: 'Higher US yields can attract dollar flows; inflation expectations and risk demand also matter.',
    ar: 'العوائد الأمريكية الأعلى قد تجذب تدفقات للدولار؛ وتتدخل أيضاً توقعات التضخم والطلب على الملاذات.',
  },
  'dxy-spx': {
    en: 'Dollar strength can weigh on overseas earnings and accompany tighter global liquidity.',
    ar: 'قوة الدولار قد تضغط على الأرباح الخارجية وتتزامن مع تشدد السيولة العالمية.',
  },
  'dxy-ndx': {
    en: 'A stronger dollar can reduce translated overseas technology revenue and risk appetite.',
    ar: 'الدولار الأقوى قد يخفض الإيرادات الخارجية للتكنولوجيا عند تحويلها ويضعف شهية المخاطرة.',
  },
  'dxy-tasi': {
    en: 'The currency peg limits direct FX exposure; oil and liquidity channels influence the relationship.',
    ar: 'ربط العملة يحد من التعرض المباشر للصرف؛ وتؤثر قنوات النفط والسيولة في العلاقة.',
  },
  'us10y-spx': {
    en: 'Higher Treasury yields can increase equity discount rates and the appeal of bonds.',
    ar: 'عوائد السندات الأعلى قد ترفع معدلات خصم الأسهم وتجعل السندات أكثر جاذبية.',
  },
  'us10y-tasi': {
    en: 'US rates can affect local financing through the currency peg; oil revenue can offset the impact.',
    ar: 'الفائدة الأمريكية قد تؤثر على التمويل المحلي عبر ربط العملة؛ وقد تعوض الإيرادات النفطية الأثر.',
  },
  'us10y-egx': {
    en: 'Higher US yields can divert foreign capital and raise external financing costs.',
    ar: 'العوائد الأمريكية الأعلى قد تسحب رأس المال الأجنبي وترفع تكاليف التمويل الخارجي.',
  },
  'spx-tasi': {
    en: 'Global risk appetite links the markets, while energy exposure makes their cycles differ.',
    ar: 'شهية المخاطرة العالمية تربط السوقين، بينما يجعل التعرض للطاقة دورتيهما مختلفتين.',
  },
  'spx-egx': {
    en: 'Global portfolio flows link the markets; local currency and economic conditions remain important.',
    ar: 'تدفقات المحافظ العالمية تربط السوقين؛ وتظل العملة المحلية والظروف الاقتصادية مؤثرة.',
  },
  'ndx-tasi': {
    en: 'Shared risk appetite supports co-movement, but technology and energy exposures differ.',
    ar: 'شهية المخاطرة المشتركة تدعم التحرك المتزامن، لكن التعرض للتكنولوجيا والطاقة مختلف.',
  },
  'ndx-egx': {
    en: 'Global liquidity provides a weak common channel across otherwise different sector compositions.',
    ar: 'السيولة العالمية توفر قناة مشتركة ضعيفة بين سوقين مختلفين في تركيب القطاعات.',
  },
  'tasi-egx': {
    en: 'Regional investment flows link the markets; oil-exporter and importer economics can diverge.',
    ar: 'تدفقات الاستثمار الإقليمية تربط السوقين؛ وقد تختلف ظروف الاقتصاد المصدر للنفط عن المستورد.',
  },
}

export function getCorrelationNote(a: string, b: string): { en: string; ar: string } | undefined {
  return CORRELATION_NOTES[`${a}-${b}`] ?? CORRELATION_NOTES[`${b}-${a}`]
}
