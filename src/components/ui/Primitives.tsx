import { useEffect, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'
import type { Company } from '@/data/market'
import { getWatchlist, toggleWatchlistTicker } from '@/lib/labs-store'
import { useThemeLang } from '@/lib/theme-lang'

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
            {eyebrow}
          </div>
        )}
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export function SectionCard({
  title,
  subtitle,
  action,
  className,
  children,
}: {
  title?: ReactNode
  subtitle?: ReactNode
  action?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section className={cn('overflow-hidden rounded-xl border border-border bg-card', className)}>
      {(title || subtitle || action) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3.5 md:px-5">
          <div className="min-w-0">
            {title && <h2 className="text-sm font-semibold">{title}</h2>}
            {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  )
}

export function ChangeBadge({ value, className }: { value: number; className?: string }) {
  const positive = value > 0
  const negative = value < 0
  return (
    <span
      dir="ltr"
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-semibold tabular-nums',
        positive && 'bg-positive/15 text-positive',
        negative && 'bg-negative/15 text-negative',
        !positive && !negative && 'bg-muted text-muted-foreground',
        className
      )}
    >
      {positive ? '+' : ''}
      {value.toFixed(2)}%
    </span>
  )
}

export function Sparkline({
  points,
  positive = true,
  className,
}: {
  points: number[]
  positive?: boolean
  className?: string
}) {
  if (!points.length) return null
  const min = Math.min(...points)
  const max = Math.max(...points)
  const span = Math.max(max - min, 1)
  const width = 160
  const height = 44
  const coords = points.map((p, idx) => {
    const x = (idx / Math.max(points.length - 1, 1)) * width
    const y = height - ((p - min) / span) * (height - 8) - 4
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  const stroke = positive ? 'var(--positive)' : 'var(--negative)'
  const areaPoints = `0,${height} ${coords.join(' ')} ${width},${height}`
  const gradId = `spark-${positive ? 'pos' : 'neg'}-${points.length}-${Math.round(points[0] * 10)}`

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-full w-full overflow-visible', className)}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#${gradId})`} />
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords.join(' ')}
      />
    </svg>
  )
}

export function StockMiniList({
  items,
  onSelect,
}: {
  items: Company[]
  onSelect: (company: Company) => void
}) {
  const { lang } = useThemeLang()
  return (
    <div className="divide-y divide-border">
      {items.map((c) => (
        <button
          key={c.ticker}
          type="button"
          onClick={() => onSelect(c)}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition-colors hover:bg-secondary/50"
        >
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">
              {lang === 'ar' ? c.nameAr : c.name}
            </div>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono font-semibold text-foreground/80">{c.ticker}</span>
              <span>·</span>
              <span>{lang === 'ar' ? c.sectorAr : c.sector}</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="text-end">
              <div dir="ltr" className="font-mono text-sm font-semibold">
                {c.price.toFixed(2)}
              </div>
              <div dir="ltr" className="font-mono text-[10px] text-muted-foreground">
                Vol {(c.volume / 1e6).toFixed(1)}M
              </div>
            </div>
            <ChangeBadge value={c.change} />
          </div>
        </button>
      ))}
    </div>
  )
}

export function Button({
  variant = 'default',
  size = 'default',
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'ghost' | 'secondary'
  size?: 'default' | 'sm' | 'lg'
}) {
  return (
    <button
      type={props.type ?? 'button'}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
        variant === 'default' &&
          'bg-primary text-primary-foreground shadow-sm hover:opacity-90',
        variant === 'outline' &&
          'border border-border bg-transparent text-foreground hover:bg-accent',
        variant === 'secondary' &&
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        variant === 'ghost' && 'text-muted-foreground hover:bg-accent hover:text-foreground',
        size === 'sm' && 'h-8 px-3 text-xs',
        size === 'default' && 'h-9 px-4 text-sm',
        size === 'lg' && 'h-11 px-6 text-sm',
        className
      )}
      {...props}
    />
  )
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

export function useWatchlist() {
  const [tickers, setTickers] = useState<string[]>(() => getWatchlist())

  useEffect(() => {
    const sync = () => setTickers(getWatchlist())
    window.addEventListener('stockscene-watchlist', sync)
    return () => window.removeEventListener('stockscene-watchlist', sync)
  }, [])

  return {
    tickers,
    has: (ticker: string) => tickers.includes(ticker.toUpperCase()),
    toggle: (ticker: string) => setTickers(toggleWatchlistTicker(ticker)),
  }
}
