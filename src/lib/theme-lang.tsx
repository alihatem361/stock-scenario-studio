import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

export type Theme = 'dark' | 'light'
export type Lang = 'en' | 'ar'

export const I18N_DICT: Record<string, { en: string; ar: string }> = {
  markets: { en: 'Markets', ar: 'الأسواق' },
  stocks: { en: 'Stocks', ar: 'الأسهم' },
  screener: { en: 'Screener', ar: 'الفاحص' },
  compare: { en: 'Compare', ar: 'المقارنة' },
  disclosures: { en: 'Disclosures', ar: 'الإفصاحات' },
  strategy: { en: 'Strategy', ar: 'الاستراتيجية' },
  portfolio: { en: 'Portfolio', ar: 'المحفظة' },
  ai: { en: 'AI Analyst', ar: 'محلل الذكاء' },
  blog: { en: 'Journal', ar: 'المدونة' },
  learn: { en: 'Learn', ar: 'تعلّم' },
  research: { en: 'Research', ar: 'الأبحاث' },
  simulator: { en: 'Scenarios', ar: 'السيناريوهات' },
  navMarket: { en: 'Market Board', ar: 'لوحة السوق' },
  navAgent: { en: 'AI Agent', ar: 'الوكيل الذكي' },
  navSimulator: { en: 'Scenario Simulator', ar: 'محاكي السيناريوهات' },
  navStocks: { en: 'Stocks & Sectors', ar: 'الأسهم والقطاعات' },
  navBlog: { en: 'Journal', ar: 'المدونة' },
  navDisclosures: { en: 'Disclosures Center', ar: 'مركز الإفصاحات' },
  moreTools: { en: 'Tools', ar: 'الأدوات' },
  officialDisclosure: { en: 'Official Verified Disclosure', ar: 'إفصاح رسمي موثق' },
  verifiedFact: { en: 'Verified Fact', ar: 'الواقعة المؤكدة' },
  aiImpactRead: { en: 'AI Impact Analysis', ar: 'تحليل الأثر المالي' },
  indicativeDisclaimer: {
    en: 'Indicative research tool; not financial advice',
    ar: 'أداة بحثية استرشادية ولا تشكل توصية مالية',
  },
  sourceRef: { en: 'Ref No.', ar: 'رقم المرجع' },
  startFree: { en: 'Start free', ar: 'ابدأ الآن مجاناً' },
  menu: { en: 'Menu', ar: 'القائمة' },
  sessionOpen: { en: 'EGX session open', ar: 'جلسة EGX مفتوحة' },
  sessionClosed: { en: 'EGX session closed', ar: 'جلسة EGX مغلقة' },
  demo: { en: 'SIMULATED MODEL', ar: 'نموذج محاكاة' },
  search: { en: 'Search companies or tickers', ar: 'ابحث عن شركة أو رمز' },
  disclaimer: {
    en: 'Stockscene is a guidance and analysis tool based on official disclosures. It is not individualized investment advice.',
    ar: 'Stockscene أداة استرشادية للتحليل تعتمد على الإفصاحات الرسمية، وليست نصيحة استثمارية فردية.',
  },
}

interface ThemeLangContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  isRtl: boolean
  t: (key: string) => string
  tr: <T = string>(en: T, ar: T) => T
}

const ThemeLangContext = createContext<ThemeLangContextValue | null>(null)

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  try {
    const stored =
      localStorage.getItem('stockscene_theme') || localStorage.getItem('stockscene-theme')
    return stored === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    return localStorage.getItem('stockscene-lang') === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

export function ThemeLangProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)
  const [lang, setLangState] = useState<Lang>(readInitialLang)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    try {
      localStorage.setItem('stockscene_theme', theme)
      localStorage.setItem('stockscene-theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('stockscene-lang', lang)
    } catch {
      // ignore
    }
  }, [lang])

  const setTheme = useCallback((v: Theme) => setThemeState(v), [])
  const toggleTheme = useCallback(
    () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  )

  const setLang = useCallback((v: Lang) => setLangState(v), [])
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'en' ? 'ar' : 'en')),
    []
  )

  const t = useCallback((key: string) => I18N_DICT[key]?.[lang] ?? key, [lang])
  const tr = useCallback(<T = string>(en: T, ar: T): T => (lang === 'ar' ? ar : en), [lang])

  return (
    <ThemeLangContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        lang,
        setLang,
        toggleLang,
        isRtl: lang === 'ar',
        t,
        tr,
      }}
    >
      {children}
    </ThemeLangContext.Provider>
  )
}

export function useThemeLang() {
  const ctx = useContext(ThemeLangContext)
  if (!ctx) {
    throw new Error('useThemeLang must be used inside ThemeLangProvider')
  }
  return ctx
}
