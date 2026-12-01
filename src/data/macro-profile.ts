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
    sectorPe: 8.5,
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
    ticker: 'SWDY',
    macroRadar: {
      usdSensitivity: {
        score: 85,
        tier: 'high_hedge',
        stanceAr: 'تحوط دولاري مرتفع (65% إيرادات تصديرية)',
        stanceEn: 'High dollar hedge (65% export revenue)',
      },
      interestRateSensitivity: { score: 35 },
    },
  },
  {
    ticker: 'ABUK',
    macroRadar: {
      usdSensitivity: { score: 90, tier: 'high_hedge' },
    },
  },
]

export function getMacroProfile(ticker: string): MacroProfile | undefined {
  return MACRO_PROFILES.find((p) => p.ticker === ticker.toUpperCase())
}
