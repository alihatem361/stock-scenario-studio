import { COMPANIES, type Company, type TrendDirection } from './market'
import { REAL_CLOSES, REAL_SNAPSHOT } from './real-market-data'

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

function buildTechnicals(c: Company): TechnicalSnapshot {
  const closes = REAL_CLOSES[c.ticker] ?? []
  const snapshot = REAL_SNAPSHOT[c.ticker]
  if (closes.length < 200 || !snapshot || snapshot.avgVolume30d === null) {
    throw new Error(`Real technical data is incomplete for ${c.ticker}`)
  }
  const allPrices = closes.map(([, price]) => price)
  const chartStart = Math.max(0, closes.length - 260)
  const recentCloses = closes.slice(chartStart)
  const prices = allPrices.slice(chartStart)
  const avgVolume = snapshot.avgVolume30d

  const series: TechnicalPoint[] = recentCloses.map(([date], i) => ({
    t: date,
    price: round2(prices[i]),
    volume: avgVolume,
  }))
  series[series.length - 1] = { ...series[series.length - 1], volume: c.volume }

  const mean = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / (arr.length || 1)
  const ma50 = round2(mean(allPrices.slice(-50)))
  const ma200 = round2(mean(allPrices.slice(-200)))

  const ema12 = ema(allPrices, 12)
  const ema26 = ema(allPrices, 26)
  const macdLine = allPrices.map((_, i) => ema12[i] - ema26[i])
  const signalLine = ema(macdLine, 9)
  const rsiSeries = computeRsi(allPrices)
  const oscillators: OscillatorPoint[] = recentCloses.map(([date], i) => {
    const sourceIndex = chartStart + i
    return {
      t: date,
      rsi: round2(rsiSeries[sourceIndex]),
      macd: round2(macdLine[sourceIndex]),
      signal: round2(signalLine[sourceIndex]),
      hist: round2(macdLine[sourceIndex] - signalLine[sourceIndex]),
    }
  })

  const rsi = rsiSeries[rsiSeries.length - 1]
  const price = snapshot.lastClose
  const high52 = snapshot.high52
  const low52 = snapshot.low52
  const macd = round2(macdLine[macdLine.length - 1])
  const macdSignal = round2(signalLine[signalLine.length - 1])
  const above50 = price >= ma50
  const above200 = price >= ma200

  return {
    ticker: c.ticker,
    rsi: round2(rsi),
    rsiState: rsi > 70 ? 'Overbought' : rsi < 30 ? 'Oversold' : 'Neutral',
    macd,
    macdSignal,
    macdHist: round2(macd - macdSignal),
    ma50,
    ma200,
    priceVsMa50: round2(((price - ma50) / ma50) * 100),
    priceVsMa200: round2(((price - ma200) / ma200) * 100),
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
    high52: round2(high52),
    low52: round2(low52),
    rangePosition: Math.round(((price - low52) / Math.max(high52 - low52, 0.01)) * 100),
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
