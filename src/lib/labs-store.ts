import { COMPANIES } from '@/data/market'

export interface PortfolioWeightItem {
  ticker: string
  weight: number
}

export interface PortfolioHolding {
  id: string
  ticker: string
  shares: number
  averageCost: number
  purchaseDate: string
  notes?: string
}

export interface PriceAlert {
  id: string
  ticker: string
  condition: 'above' | 'below'
  targetPrice: number
  createdAt: string
}

const STRATEGY_KEY = 'stockscene-strategy-answers'
const WEIGHTS_KEY = 'stockscene-portfolio-v2'
const HOLDINGS_KEY = 'stockscene_portfolio_v2'
const WATCHLIST_KEY = 'stockscene_watchlist_v2'
const ALERTS_KEY = 'stockscene_alerts_v1'

const TICKER_RE = /^[A-Za-z0-9]{1,10}$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const VALID_TICKERS = new Set(COMPANIES.map((c) => c.ticker))

const DEFAULT_WEIGHTS: PortfolioWeightItem[] = [
  { ticker: 'COMI', weight: 30 },
  { ticker: 'TMGH', weight: 25 },
  { ticker: 'ABUK', weight: 25 },
  { ticker: 'HRHO', weight: 20 },
]

const DEFAULT_WATCHLIST = ['COMI', 'TMGH', 'ABUK', 'ORAS', 'HRHO', 'FWRY']

const DEFAULT_HOLDINGS: PortfolioHolding[] = [
  {
    id: 'seed-comi',
    ticker: 'COMI',
    shares: 250,
    averageCost: 125.5,
    purchaseDate: '2026-12-10',
    notes: 'Core EGX30 banking anchor',
  },
  {
    id: 'seed-oras',
    ticker: 'ORAS',
    shares: 80,
    averageCost: 728,
    purchaseDate: '2026-12-10',
    notes: 'USD reporting & global construction hedge',
  },
  {
    id: 'seed-tmgh',
    ticker: 'TMGH',
    shares: 300,
    averageCost: 87.65,
    purchaseDate: '2026-12-10',
    notes: 'Regional presales & hospitality USD inflows',
  },
  {
    id: 'seed-abuk',
    ticker: 'ABUK',
    shares: 180,
    averageCost: 68.79,
    purchaseDate: '2026-12-10',
    notes: 'Dividend & USD urea export cash flow',
  },
]

function readSession<T>(key: string): T | undefined {
  try {
    const raw = sessionStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : undefined
  } catch {
    return undefined
  }
}

function writeSession<T>(key: string, value: T) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event('stockscene-labs'))
}

export function getStrategyAnswers(): Record<string, string> {
  return readSession<Record<string, string>>(STRATEGY_KEY) ?? {}
}

export function saveStrategyAnswers(answers: Record<string, string>) {
  writeSession(STRATEGY_KEY, answers)
}

export function getPortfolioWeights(): PortfolioWeightItem[] {
  const stored = readSession<PortfolioWeightItem[]>(WEIGHTS_KEY)
  if (!stored) return DEFAULT_WEIGHTS
  const filtered = stored.filter((w) => VALID_TICKERS.has(w.ticker))
  return filtered.length > 0 ? filtered : DEFAULT_WEIGHTS
}

export function savePortfolioWeights(items: PortfolioWeightItem[]) {
  writeSession(WEIGHTS_KEY, items)
}

function isValidHolding(item: unknown): item is PortfolioHolding {
  if (!item || typeof item !== 'object') return false
  const h = item as Record<string, unknown>
  return (
    typeof h.id === 'string' &&
    typeof h.ticker === 'string' &&
    TICKER_RE.test(h.ticker) &&
    VALID_TICKERS.has(h.ticker.toUpperCase()) &&
    typeof h.shares === 'number' &&
    Number.isFinite(h.shares) &&
    h.shares > 0 &&
    typeof h.averageCost === 'number' &&
    Number.isFinite(h.averageCost) &&
    h.averageCost > 0 &&
    typeof h.purchaseDate === 'string' &&
    DATE_RE.test(h.purchaseDate) &&
    (h.notes === undefined || typeof h.notes === 'string')
  )
}

export function getPortfolioHoldings(): PortfolioHolding[] {
  try {
    const raw = localStorage.getItem(HOLDINGS_KEY)
    if (!raw) return DEFAULT_HOLDINGS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isValidHolding).slice(0, 200) : DEFAULT_HOLDINGS
  } catch {
    return DEFAULT_HOLDINGS
  }
}

export function savePortfolioHoldings(holdings: PortfolioHolding[]) {
  try {
    localStorage.setItem(HOLDINGS_KEY, JSON.stringify(holdings.filter(isValidHolding)))
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event('stockscene-labs'))
}

export function getWatchlist(): string[] {
  try {
    const raw = localStorage.getItem(WATCHLIST_KEY)
    if (!raw) return DEFAULT_WATCHLIST
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter((x) => typeof x === 'string' && VALID_TICKERS.has(x.toUpperCase()))
      : DEFAULT_WATCHLIST
  } catch {
    return DEFAULT_WATCHLIST
  }
}

export function toggleWatchlistTicker(ticker: string): string[] {
  const upper = ticker.toUpperCase()
  const cur = getWatchlist()
  const next = cur.includes(upper) ? cur.filter((t) => t !== upper) : [...cur, upper]
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next))
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event('stockscene-watchlist'))
  return next
}

export function getAlerts(): PriceAlert[] {
  try {
    const raw = localStorage.getItem(ALERTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveAlerts(alerts: PriceAlert[]) {
  try {
    localStorage.setItem(ALERTS_KEY, JSON.stringify(alerts))
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event('stockscene-alerts'))
}

export interface PortfolioMetrics {
  totalCostEGP: number
  currentValueEGP: number
  unrealizedPnLEGP: number
  unrealizedPnLPct: number
  dailyPnLEGP: number
  dailyPnLPct: number
  dividendYieldEst: number
  macroShieldScore: number
}

export function computePortfolioMetrics(
  holdings: PortfolioHolding[],
  getQuote: (ticker: string) => { price: number; changePct: number; dividend: number } | undefined,
  isHedge: (ticker: string) => boolean
): PortfolioMetrics {
  let totalCost = 0
  let currentValue = 0
  let dailyPnL = 0
  let weightedDividend = 0
  let shieldedValue = 0

  for (const h of holdings) {
    const q = getQuote(h.ticker)
    if (!q) continue
    const val = h.shares * q.price
    totalCost += h.shares * h.averageCost
    currentValue += val
    dailyPnL += val - val / (1 + q.changePct / 100)
    weightedDividend += val * q.dividend
    if (isHedge(h.ticker)) {
      shieldedValue += val
    }
  }

  const unrealizedPnL = currentValue - totalCost
  return {
    totalCostEGP: totalCost,
    currentValueEGP: currentValue,
    unrealizedPnLEGP: unrealizedPnL,
    unrealizedPnLPct: totalCost > 0 ? (unrealizedPnL / totalCost) * 100 : 0,
    dailyPnLEGP: dailyPnL,
    dailyPnLPct: currentValue - dailyPnL > 0 ? (dailyPnL / (currentValue - dailyPnL)) * 100 : 0,
    dividendYieldEst: currentValue > 0 ? weightedDividend / currentValue : 0,
    macroShieldScore: currentValue > 0 ? Math.round((shieldedValue / currentValue) * 100) : 0,
  }
}
