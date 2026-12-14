import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  BriefcaseBusiness,
  CandlestickChart,
  BarChart3,
  FlaskConical,
  GraduationCap,
  Languages,
  Menu,
  Moon,
  Newspaper,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { INDEX_SNAPSHOT, REAL_SNAPSHOT } from '@/data/real-market-data'
import { PRICE_AS_OF } from '@/data/market'
import { useThemeLang } from '@/lib/theme-lang'

export const TICKER_AS_OF = PRICE_AS_OF

export interface TickerRibbonItem {
  key: string
  label: string
  labelAr: string
  value: string
  unit?: string
  change?: number
  ticker?: string
}

const formatTickerValue = (value: number) =>
  value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export const TICKER_ITEMS: TickerRibbonItem[] = [
  {
    key: 'EGX30',
    label: 'EGX 30',
    labelAr: 'EGX 30',
    value: formatTickerValue(INDEX_SNAPSHOT.EGX30.lastClose),
    change: INDEX_SNAPSHOT.EGX30.changePct,
  },
  {
    key: 'COMI',
    label: 'CIB (COMI)',
    labelAr: 'التجاري الدولي (COMI)',
    value: formatTickerValue(REAL_SNAPSHOT.COMI.lastClose),
    change: REAL_SNAPSHOT.COMI.changePct,
    unit: 'EGP',
    ticker: 'COMI',
  },
  {
    key: 'TMGH',
    label: 'TMG Holding (TMGH)',
    labelAr: 'طلعت مصطفى (TMGH)',
    value: formatTickerValue(REAL_SNAPSHOT.TMGH.lastClose),
    change: REAL_SNAPSHOT.TMGH.changePct,
    unit: 'EGP',
    ticker: 'TMGH',
  },
  {
    key: 'ORAS',
    label: 'Orascom (ORAS)',
    labelAr: 'أوراسكوم (ORAS)',
    value: formatTickerValue(REAL_SNAPSHOT.ORAS.lastClose),
    change: REAL_SNAPSHOT.ORAS.changePct,
    unit: 'EGP',
    ticker: 'ORAS',
  },
  {
    key: 'HRHO',
    label: 'EFG Holding (HRHO)',
    labelAr: 'إي إف جي (HRHO)',
    value: formatTickerValue(REAL_SNAPSHOT.HRHO.lastClose),
    change: REAL_SNAPSHOT.HRHO.changePct,
    unit: 'EGP',
    ticker: 'HRHO',
  },
  {
    key: 'FWRY',
    label: 'Fawry (FWRY)',
    labelAr: 'فوري (FWRY)',
    value: formatTickerValue(REAL_SNAPSHOT.FWRY.lastClose),
    change: REAL_SNAPSHOT.FWRY.changePct,
    unit: 'EGP',
    ticker: 'FWRY',
  },
  { key: 'USDEGP', label: 'USD/EGP', labelAr: 'دولار/جنيه', value: '48.55' },
  { key: 'BRENT', label: 'Brent', labelAr: 'برنت', value: '$74.20' },
]

export function isEgxSessionOpen(date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Cairo',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const day = get('weekday')
  const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'))
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'].includes(day) && mins >= 600 && mins < 870
}

export function isMarketSessionOpen(
  zone: string,
  openMins: number,
  closeMins: number,
  days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  date = new Date()
): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'))
  return days.includes(get('weekday')) && mins >= openMins && mins < closeMins
}

const TOUR_DONE_KEY = 'stockscene_tour_done'
const TOUR_START_EVENT = 'ss-tour-start'
const TOUR_MENU_EVENT = 'ss-tour-menu'

interface TourStep {
  target?: string
  en: [string, string]
  ar: [string, string]
}

const TOUR_STEPS: TourStep[] = [
  {
    en: [
      'Welcome to Stockscene',
      'A 30-second tour of the main areas. You can skip it any time and replay it later from the menu.',
    ],
    ar: [
      'أهلاً بك في Stockscene',
      'جولة سريعة لا تتجاوز 30 ثانية على أهم الأقسام. يمكنك تخطيها في أي وقت وإعادتها لاحقاً من القائمة.',
    ],
  },
  {
    target: 'home',
    en: [
      'Home',
      'Your starting point: the morning briefing and a calm summary of what matters on the EGX today.',
    ],
    ar: [
      'الرئيسية',
      'نقطة البداية: الإيجاز الصباحي وملخص هادئ لأهم ما يحدث في البورصة المصرية اليوم.',
    ],
  },
  {
    target: '/dashboard',
    en: ['Market board', 'The dashboard: indices, movers and sectors on one screen.'],
    ar: ['لوحة السوق', 'لوحة المتابعة: المؤشرات والأسهم الأكثر حركة والقطاعات في شاشة واحدة.'],
  },
  {
    target: '/ai',
    en: [
      'AI assistant',
      'Here you can ask the AI agent about anything related to the stock market.',
    ],
    ar: ['المساعد الذكي', 'هنا تقدر تسأل الوكيل الاصطناعي عن أي حاجة تخص البورصة'],
  },
  {
    target: '/stocks',
    en: [
      'Stocks, markets and screener',
      'Browse companies and sectors. The Tools menu also has Markets and the Screener to filter stocks by your own criteria.',
    ],
    ar: [
      'الأسهم والأسواق والفاحص',
      'تصفح الشركات والقطاعات. وفي قائمة الأدوات ستجد الأسواق والفاحص لتصفية الأسهم حسب معاييرك.',
    ],
  },
  {
    target: '/simulator',
    en: [
      'Scenario simulator',
      'Test how changes in the dollar rate or interest rates could affect a stock. Indicative only.',
    ],
    ar: [
      'محاكي السيناريوهات',
      'جرّب أثر تغيّر سعر الدولار أو الفائدة على السهم. للاسترشاد فقط.',
    ],
  },
  {
    target: '/blog',
    en: [
      'Journal',
      'Short research notes that explain ratios, valuation and market ideas in plain language.',
    ],
    ar: ['المدونة', 'مقالات بحثية قصيرة تشرح المفاهيم والمؤشرات بلغة بسيطة.'],
  },
]

function findTourTarget(target: string): Element | null {
  const nodes = document.querySelectorAll(`[data-tour="${target}"]`)
  for (const el of nodes) {
    const rect = el.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) return el
  }
  return null
}

export function triggerSiteTour() {
  window.dispatchEvent(new CustomEvent(TOUR_START_EVENT))
}

function SiteTour() {
  const { lang, tr } = useThemeLang()
  const [stepIndex, setStepIndex] = useState<number | null>(null)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const [viewport, setViewport] = useState({ w: 0, h: 0 })
  const cardRef = useRef<HTMLDivElement>(null)
  const nextBtnRef = useRef<HTMLButtonElement>(null)
  const [cardHeight, setCardHeight] = useState(180)

  const closeTour = useCallback(() => {
    try {
      localStorage.setItem(TOUR_DONE_KEY, '1')
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent(TOUR_MENU_EVENT, { detail: false }))
    setStepIndex(null)
  }, [])

  useEffect(() => {
    const onStart = () => {
      window.dispatchEvent(new CustomEvent(TOUR_MENU_EVENT, { detail: false }))
      setStepIndex(0)
    }
    window.addEventListener(TOUR_START_EVENT, onStart)
    return () => window.removeEventListener(TOUR_START_EVENT, onStart)
  }, [])

  const step = stepIndex === null ? null : TOUR_STEPS[stepIndex]

  const measure = useCallback(() => {
    setViewport({ w: window.innerWidth, h: window.innerHeight })
    if (!step?.target) {
      setRect(null)
      return
    }
    const el = findTourTarget(step.target)
    setRect(el ? el.getBoundingClientRect() : null)
  }, [step])

  useEffect(() => {
    if (stepIndex === null) return
    const needsMobileMenu =
      window.matchMedia('(max-width: 1023px)').matches && !!step?.target && step.target !== 'home'
    window.dispatchEvent(new CustomEvent(TOUR_MENU_EVENT, { detail: needsMobileMenu }))
    const timer = window.setTimeout(
      () => {
        if (step?.target) {
          findTourTarget(step.target)?.scrollIntoView({ block: 'nearest' })
        }
        measure()
      },
      needsMobileMenu ? 260 : 30
    )
    return () => window.clearTimeout(timer)
  }, [stepIndex, step, measure])

  useEffect(() => {
    if (stepIndex === null) return
    const onResize = () => measure()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeTour()
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const forward = (e.key === 'ArrowRight') === (lang === 'en')
        setStepIndex((cur) =>
          cur === null
            ? cur
            : forward
              ? Math.min(cur + 1, TOUR_STEPS.length - 1)
              : Math.max(cur - 1, 0)
        )
      }
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onResize, true)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize, true)
      window.removeEventListener('keydown', onKey)
    }
  }, [stepIndex, measure, closeTour, lang])

  useLayoutEffect(() => {
    if (cardRef.current) setCardHeight(cardRef.current.offsetHeight)
    nextBtnRef.current?.focus({ preventScroll: true })
  }, [stepIndex, lang])

  if (stepIndex === null || !step) return null

  const isLast = stepIndex === TOUR_STEPS.length - 1
  const [title, desc] = lang === 'ar' ? step.ar : step.en
  const isSmall = viewport.w < 640
  const width = Math.min(360, viewport.w - 24)

  let style: React.CSSProperties = { width }
  if (isSmall || !rect) {
    style = isSmall
      ? { left: 12, right: 12, bottom: 12 }
      : {
          left: Math.max(12, (viewport.w - width) / 2),
          top: Math.max(12, (viewport.h - cardHeight) / 2),
          width,
        }
  } else {
    const below = rect.bottom + 18
    style = {
      top: below + cardHeight + 12 > viewport.h ? Math.max(12, rect.top - 18 - cardHeight) : below,
      left: Math.min(Math.max(12, rect.left + rect.width / 2 - width / 2), viewport.w - width - 12),
      width,
    }
  }

  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      {rect ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed rounded-lg ring-2 ring-primary transition-all duration-200"
          style={{
            top: rect.top - 6,
            left: rect.left - 6,
            width: rect.width + 12,
            height: rect.height + 12,
            boxShadow: '0 0 0 9999px rgba(3,8,20,0.66)',
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="fixed inset-0"
          style={{ background: 'rgba(3,8,20,0.66)' }}
        />
      )}
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={tr('Site tour', 'جولة في الموقع')}
        className="fixed rounded-xl border border-border bg-card p-4 text-card-foreground shadow-2xl"
        style={style}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-base font-semibold leading-snug">{title}</h2>
          <span className="shrink-0 text-xs text-muted-foreground" dir="ltr">
            {stepIndex + 1}/{TOUR_STEPS.length}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={closeTour}
            className="h-9 rounded-md px-2 text-sm text-muted-foreground hover:text-foreground"
          >
            {tr('Skip', 'تخطّي')}
          </button>
          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => setStepIndex(stepIndex - 1)}
                className="h-9 rounded-md border border-border px-3 text-sm hover:bg-accent"
              >
                {tr('Back', 'السابق')}
              </button>
            )}
            <button
              ref={nextBtnRef}
              type="button"
              onClick={() => (isLast ? closeTour() : setStepIndex(stepIndex + 1))}
              className="h-9 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              {isLast ? tr('Done', 'إنهاء') : stepIndex === 0 ? tr('Start', 'ابدأ') : tr('Next', 'التالي')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const PRIMARY_NAV = [
  { to: '/dashboard', key: 'navMarket' },
  { to: '/ai', key: 'navAgent' },
  { to: '/simulator', key: 'navSimulator' },
  { to: '/stocks', key: 'navStocks' },
  { to: '/disclosures', key: 'navDisclosures' },
  { to: '/blog', key: 'navBlog' },
]

const SIDEBAR_TOOLS = [
  { to: '/markets', key: 'markets', icon: CandlestickChart },
  { to: '/screener', key: 'screener', icon: Search },
  { to: '/compare', key: 'compare', icon: BarChart3 },
  { to: '/strategy', key: 'strategy', icon: FlaskConical },
  { to: '/portfolio', key: 'portfolio', icon: BriefcaseBusiness },
  { to: '/blog', key: 'blog', icon: Newspaper },
  { to: '/learn', key: 'learn', icon: GraduationCap },
  { to: '/research', key: 'research', icon: CandlestickChart },
]

function BrandLogo() {
  return (
    <Link to="/" data-tour="home" className="flex items-center gap-2.5" aria-label="Stockscene">
      <img
        src={`${import.meta.env.BASE_URL}stockscene-mark.png`}
        width={32}
        height={32}
        alt=""
        className="size-8 object-contain"
      />
      <span className="text-lg font-bold tracking-tight text-foreground">Stockscene</span>
    </Link>
  )
}

function SessionStatus({ className = '' }: { className?: string }) {
  const { t } = useThemeLang()
  const [open, setOpen] = useState<boolean | null>(null)

  useEffect(() => {
    const update = () => setOpen(isEgxSessionOpen())
    update()
    const id = window.setInterval(update, 60000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className={`inline-flex min-w-36 items-center gap-2 text-xs text-muted-foreground ${className}`}>
      <span
        className={`size-2 rounded-full ${open ? 'animate-gold-pulse bg-emerald-500' : 'bg-slate-600'}`}
        aria-hidden="true"
      />
      {open === null ? '\u00A0' : t(open ? 'sessionOpen' : 'sessionClosed')}
    </span>
  )
}

function LangButton({ className = '' }: { className?: string }) {
  const { lang, setLang } = useThemeLang()
  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
      className={`inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground ${className}`}
    >
      <Languages className="size-4" />
      {lang === 'en' ? 'العربية' : 'English'}
    </button>
  )
}

function ThemeButton() {
  const { theme, toggleTheme, tr } = useThemeLang()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={tr('Switch dark / light mode', 'تبديل الوضع الداكن / الفاتح')}
      title="Boardroom Navy / Ivory Private Bank"
      className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      <span className="relative block size-4">
        <Sun
          className={`absolute inset-0 size-4 text-primary drop-shadow-[0_0_6px_rgba(212,175,55,0.6)] transition-all duration-200 ease-out ${
            theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
          }`}
        />
        <Moon
          className={`absolute inset-0 size-4 transition-all duration-200 ease-out ${
            theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-75 opacity-0'
          }`}
        />
      </span>
    </button>
  )
}

function StartCta({ className = '', onClick }: { className?: string; onClick?: () => void }) {
  const { t } = useThemeLang()
  return (
    <Link
      to="/dashboard"
      onClick={onClick}
      className={`agent-gradient inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md px-4 text-sm font-semibold text-foreground shadow-sm shadow-primary/20 transition-opacity hover:opacity-90 ${className}`}
    >
      {t('startFree')}
    </Link>
  )
}

export function Header() {
  const { t, tr } = useThemeLang()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const onTourMenu = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail
      setMenuOpen(!!detail)
    }
    window.addEventListener(TOUR_MENU_EVENT, onTourMenu)
    return () => window.removeEventListener(TOUR_MENU_EVENT, onTourMenu)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const isActive = (to: string) => pathname === to || pathname.startsWith(`${to}/`)

  return (
    <>
      <header className="sticky top-0 z-50 flex h-16 w-full items-center gap-4 border-b border-border bg-background/85 px-4 backdrop-blur-md md:px-6">
        <BrandLogo />
        <nav
          className="mx-auto hidden h-full items-stretch gap-4 lg:flex xl:gap-6"
          aria-label="Primary"
        >
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-tour={item.to}
              className={`flex items-center whitespace-nowrap border-b-2 px-1 text-[13px] transition-colors xl:text-sm ${
                isActive(item.to)
                  ? 'border-primary font-semibold text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <div className="hidden xl:block">
            <SessionStatus />
          </div>
          <LangButton />
          <ThemeButton />
          <div className="hidden sm:block">
            <StartCta />
          </div>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t('menu')}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain border-t border-border bg-background/95 p-4 backdrop-blur-xl transition-all duration-200 lg:hidden ${
          menuOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="space-y-1" aria-label="Mobile">
          {PRIMARY_NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              tabIndex={menuOpen ? 0 : -1}
              data-tour={item.to}
              className={`flex h-11 items-center rounded-md border-s-2 px-3 text-sm ${
                isActive(item.to)
                  ? 'border-primary bg-accent font-semibold text-foreground'
                  : 'border-transparent text-muted-foreground'
              }`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="mt-5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {t('moreTools')}
        </div>
        <nav className="mt-2 grid grid-cols-2 gap-1" aria-label="Tools">
          {SIDEBAR_TOOLS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                tabIndex={menuOpen ? 0 : -1}
                className="flex h-10 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground hover:bg-accent"
              >
                <Icon className="size-4" />
                {t(item.key)}
              </Link>
            )
          })}
        </nav>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          <SessionStatus />
          <div className="flex items-center gap-1">
            <ThemeButton />
            <LangButton />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMenuOpen(false)
            triggerSiteTour()
          }}
          className="mt-3 flex h-10 w-full items-center justify-center rounded-md text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          {tr('Replay site tour', 'إعادة جولة الموقع')}
        </button>

        <StartCta className="mt-4 h-11 w-full" />
      </div>

      <SiteTour />
    </>
  )
}

export function Footer() {
  const { t, tr } = useThemeLang()
  return (
    <footer className="border-t border-border px-4 py-8 text-xs text-muted-foreground md:px-6">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 md:flex-row md:items-center">
        <BrandLogo />
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 md:ms-8">
          {PRIMARY_NAV.map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-foreground">
              {t(item.key)}
            </Link>
          ))}
          <button type="button" onClick={triggerSiteTour} className="hover:text-foreground">
            {tr('Replay site tour', 'إعادة جولة الموقع')}
          </button>
          <Link to="/research" className="hover:text-foreground">
            {tr('Research', 'الأبحاث')}
          </Link>
        </nav>
        <p className="md:ms-auto md:max-w-md">{t('disclaimer')}</p>
      </div>
    </footer>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  const { t } = useThemeLang()
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto flex max-w-[1600px]">
        <aside className="hidden w-52 shrink-0 border-e border-border p-3 lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)]">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {t('moreTools')}
          </div>
          <nav className="space-y-1">
            {SIDEBAR_TOOLS.map((item) => {
              const Icon = item.icon
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex h-9 items-center gap-3 rounded-md px-3 text-sm transition-colors ${
                    active
                      ? 'bg-primary/10 font-medium text-primary'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                  }`}
                >
                  <Icon className="size-4" />
                  {t(item.key)}
                </Link>
              )
            })}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
      <Footer />
    </div>
  )
}
