import { COMPANIES, type Company, type TrendDirection } from './market'

export interface TechnicalPoint {
  t: string
  price: number
  volume: number
}

export interface OscillatorPoint {
  t: string
  rsi: number
  macd: number
  signal: number
  hist: number
}

export interface TechnicalSnapshot {
  ticker: string
  rsi: number
  rsiState: 'Overbought' | 'Oversold' | 'Neutral'
  macd: number
  macdSignal: number
  macdHist: number
  ma50: number
  ma200: number
  priceVsMa50: number
  priceVsMa200: number
  maContext: string
  volume: number
  avgVolume: number
  volumeRatio: number
  high52: number
  low52: number
  rangePosition: number
  priceTrend: TrendDirection
  series: TechnicalPoint[]
  oscillators: OscillatorPoint[]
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

const round2 = (v: number) => Math.round(v * 100) / 100

function ema(values: number[], period: number): number[] {
  const k = 2 / (period + 1)
  const out: number[] = []
  let acc = values[0] ?? 0
  values.forEach((v, i) => {
    acc = i === 0 ? v : v * k + acc * (1 - k)
    out.push(acc)
  })
  return out
}

function computeRsi(values: number[], period = 14): number[] {
  const out: number[] = []
  let avgGain = 0
  let avgLoss = 0
  for (let i = 1; i < values.length; i++) {
    const diff = values[i] - values[i - 1]
    const gain = Math.max(diff, 0)
    const loss = Math.max(-diff, 0)
    if (i <= period) {
      avgGain += gain / period
      avgLoss += loss / period
      out.push(50)
      continue
    }
    avgGain = (avgGain * (period - 1) + gain) / period
    avgLoss = (avgLoss * (period - 1) + loss) / period
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss
    out.push(avgLoss === 0 ? 100 : 100 - 100 / (1 + rs))
  }
  return [50, ...out]
}

const SESSIONS = 260

function buildTechnicals(c: Company): TechnicalSnapshot {
  const rand = createPrng(hashSeed(`${c.ticker}-tech`))
  const annualDrift =
    (c.epsGrowth / 100) * 0.5 + (c.trend === 'Bullish' ? 0.18 : c.trend === 'Bearish' ? -0.14 : 0.02)
  const vol = 0.011 + (c.sector === 'Technology' ? 0.007 : c.sector === 'Banks' ? 0.002 : 0.004)
  const startPrice = c.price / (1 + annualDrift)
  const raw: number[] = []
  let cur = startPrice

  for (let i = 0; i < SESSIONS; i++) {
    const step = (startPrice * annualDrift) / SESSIONS
    cur = cur + step + (rand() - 0.5) * cur * vol * 2
    raw.push(Math.max(cur, c.price * 0.35))
  }

  const endScale = c.price / raw[raw.length - 1]
  const prices = raw.map((v, i) => round2(v * (1 + (endScale - 1) * (i / (SESSIONS - 1)))))
  const avgVolume = Math.round(c.volume * (0.82 + rand() * 0.34))

  const series: TechnicalPoint[] = prices.map((price, i) => ({
    t: `S${i + 1}`,
    price,
    volume: Math.round(avgVolume * (0.55 + rand() * 0.95)),
  }))
  series[series.length - 1] = { ...series[series.length - 1], volume: c.volume }

  const mean = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / (arr.length || 1)
  const ma50 = round2(mean(prices.slice(-50)))
  const ma200 = round2(mean(prices.slice(-200)))

  const ema12 = ema(prices, 12)
  const ema26 = ema(prices, 26)
  const macdLine = prices.map((_, i) => ema12[i] - ema26[i])
  const signalLine = ema(macdLine, 9)

  const rawRsi = computeRsi(prices)
  const rsiOffset = c.rsi - rawRsi[rawRsi.length - 1]
  const adjRsi = rawRsi.map((v) => Math.max(2, Math.min(98, round2(v + rsiOffset))))

  const oscillators: OscillatorPoint[] = prices.map((_, i) => ({
    t: `S${i + 1}`,
    rsi: adjRsi[i],
    macd: round2(macdLine[i]),
    signal: round2(signalLine[i]),
    hist: round2(macdLine[i] - signalLine[i]),
  }))

  const high52 = round2(Math.max(...prices))
  const low52 = round2(Math.min(...prices))
  const macd = round2(macdLine[macdLine.length - 1])
  const macdSignal = round2(signalLine[signalLine.length - 1])
  const above50 = c.price >= ma50
  const above200 = c.price >= ma200

  return {
    ticker: c.ticker,
    rsi: c.rsi,
    rsiState: c.rsi > 70 ? 'Overbought' : c.rsi < 30 ? 'Oversold' : 'Neutral',
    macd,
    macdSignal,
    macdHist: round2(macd - macdSignal),
    ma50,
    ma200,
    priceVsMa50: round2(((c.price - ma50) / ma50) * 100),
    priceVsMa200: round2(((c.price - ma200) / ma200) * 100),
    maContext:
      above50 && above200
        ? 'Above both averages'
        : above50
          ? 'Above 50D, below 200D'
          : above200
            ? 'Below 50D, above 200D'
            : 'Below both averages',
    volume: c.volume,
    avgVolume,
    volumeRatio: round2(c.volume / avgVolume),
    high52,
    low52,
    rangePosition: Math.round(((c.price - low52) / Math.max(high52 - low52, 0.01)) * 100),
    priceTrend: c.trend,
    series,
    oscillators,
  }
}

const cache = new Map<string, TechnicalSnapshot>()

export function getTechnicals(ticker: string): TechnicalSnapshot | undefined {
  const key = ticker.toUpperCase()
  const company = COMPANIES.find((c) => c.ticker === key)
  if (!company) return undefined
  if (!cache.has(key)) {
    cache.set(key, buildTechnicals(company))
  }
  return cache.get(key)
}
