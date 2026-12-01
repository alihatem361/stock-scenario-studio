export interface MacroProfile {
  ticker: string
  egx30Weight?: number
  sectorPe?: number
  recommendation?: 'strong_buy' | 'buy' | 'hold'
  fairValue?: {
    min: number
    max: number
    consensus: number
  }
  macroRadar: {
    usdSensitivity?: {
      score: number
      tier: 'high_hedge' | 'neutral' | 'sensitive'
      stanceAr?: string
      stanceEn?: string
    }
    interestRateSensitivity?: {
      score: number
      debtToEquity?: number
      interestCoverage?: number
      stanceAr?: string
      stanceEn?: string
    }
    pricingPower?: {
      passThroughDays: number
      stanceAr?: string
      stanceEn?: string
    }
  }
}

const MACRO_PROFILES: MacroProfile[] = [
  {
    ticker: 'COMI',
    egx30Weight: 28.4,
    sectorPe: 6.0,
    recommendation: 'strong_buy',
    fairValue: { min: 92, max: 96, consensus: 94 },
    macroRadar: {
      usdSensitivity: { score: 20, tier: 'neutral' },
      interestRateSensitivity: {
        score: 75,
        debtToEquity: 0.45,
        interestCoverage: 4.8,
        stanceAr: 'مستفيد من هوامش الفائدة المرتفعة (NIM)',
        stanceEn: 'Benefits from high net interest margins (NIM)',
      },
      pricingPower: {
        passThroughDays: 30,
        stanceAr: 'مرونة تسعيرية فورية تحمي هوامش الربح',
        stanceEn: 'Immediate pricing flexibility protects margins',
      },
    },
  },
  {
    ticker: 'ABUK',
    sectorPe: 6.2,
    fairValue: { min: 68, max: 76, consensus: 72 },
    macroRadar: {
      usdSensitivity: {
        score: 90,
        tier: 'high_hedge',
        stanceAr: 'تحوط دولاري مرتفع من صادرات اليوريا والأسمدة',
        stanceEn: 'High dollar hedge from urea and nitrogen fertilizer exports',
      },
      interestRateSensitivity: { score: 85, debtToEquity: 0.09 },
    },
  },
  {
    ticker: 'ORAS',
    fairValue: { min: 340, max: 375, consensus: 358 },
    macroRadar: {
      usdSensitivity: {
        score: 92,
        tier: 'high_hedge',
        stanceAr: 'قوائم مالية وتوزيعات بالدولار وعمليات كبرى في أمريكا والخليج',
        stanceEn: 'USD reporting, USD dividends, and US/GCC construction backlog',
      },
      interestRateSensitivity: { score: 70, debtToEquity: 0.39 },
    },
  },
  {
    ticker: 'TMGH',
    fairValue: { min: 64, max: 72, consensus: 68 },
    macroRadar: {
      usdSensitivity: {
        score: 78,
        tier: 'high_hedge',
        stanceAr: 'تدفقات دولارية من الفنادق ومبيعات مشروع بنان في السعودية',
        stanceEn: 'USD inflows from luxury hospitality and Banan Saudi presales',
      },
      interestRateSensitivity: { score: 52, debtToEquity: 0.73 },
    },
  },
  {
    ticker: 'MFPC',
    fairValue: { min: 48, max: 55, consensus: 51 },
    macroRadar: {
      usdSensitivity: {
        score: 88,
        tier: 'high_hedge',
        stanceAr: 'صادرات يوريا دولارية من المنطقة الحرة بدمياط',
        stanceEn: 'USD urea export cash flows from Damietta Free Zone',
      },
      interestRateSensitivity: { score: 82, debtToEquity: 0.12 },
    },
  },
  {
    ticker: 'HRHO',
    fairValue: { min: 25, max: 29, consensus: 27 },
    macroRadar: {
      usdSensitivity: {
        score: 68,
        tier: 'high_hedge',
        stanceAr: 'إيرادات دولارية وخليجية قوية من بنوك الاستثمار والسمسرة',
        stanceEn: 'Strong GCC/USD investment banking and brokerage revenue',
      },
      interestRateSensitivity: { score: 58, debtToEquity: 0.68 },
    },
  },
]

export function getMacroProfile(ticker: string): MacroProfile | undefined {
  return MACRO_PROFILES.find((p) => p.ticker === ticker.toUpperCase())
}
