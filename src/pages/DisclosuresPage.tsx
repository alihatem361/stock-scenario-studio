import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Search } from 'lucide-react'
import { Input, PageHeader, SectionCard } from '@/components/ui/Primitives'
import {
  DISCLOSURE_CATEGORIES,
  DISCLOSURE_CATEGORY_AR,
  getAllDisclosures,
} from '@/data/company-intel'
import { COMPANIES } from '@/data/market'
import { useThemeLang } from '@/lib/theme-lang'

export function DisclosuresPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'

  const all = useMemo(() => getAllDisclosures(), [])
  const [query, setQuery] = useState('')
  const [ticker, setTicker] = useState('ALL')
  const [category, setCategory] = useState('ALL')
  const [year, setYear] = useState('ALL')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter(
      (d) =>
        (ticker === 'ALL' || d.ticker === ticker) &&
        (category === 'ALL' || d.category === category) &&
        (year === 'ALL' || d.date.startsWith(year)) &&
        (!q ||
          `${d.ticker} ${d.title} ${d.titleAr} ${d.summary} ${d.summaryAr}`
            .toLowerCase()
            .includes(q))
    )
  }, [all, query, ticker, category, year])

  return (
    <>
      <PageHeader
        eyebrow={tr('Market disclosures', 'إفصاحات السوق')}
        title={tr('Disclosure centre', 'مركز الإفصاحات')}
        description={tr(
          'Every disclosure in the illustrative sample dataset, searchable by keyword, company, category and year.',
          'كل الإفصاحات في البيانات التوضيحية، قابلة للبحث بالكلمة والشركة والتصنيف والسنة.'
        )}
      />

      <SectionCard title={tr('Disclosure search', 'البحث في الإفصاحات')} className="mb-6">
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="absolute start-3 top-2.5 size-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr('Keyword or ticker...', 'كلمة مفتاحية أو رمز...')}
              className="ps-9"
            />
          </div>

          <select
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="ALL">{tr('All companies', 'كل الشركات')}</option>
            {COMPANIES.map((c) => (
              <option key={c.ticker} value={c.ticker}>
                {c.ticker} — {isAr ? c.nameAr : c.name}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="ALL">{tr('All categories', 'كل التصنيفات')}</option>
            {DISCLOSURE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {isAr ? DISCLOSURE_CATEGORY_AR[cat] : cat}
              </option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="ALL">{tr('All years', 'كل السنوات')}</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
        </div>
      </SectionCard>

      <SectionCard
        title={`${filtered.length} ${tr('disclosures', 'إفصاح')}`}
        subtitle={tr('Showing up to 60 latest matches', 'عرض أحدث 60 نتيجة مطابقة')}
      >
        <div className="divide-y divide-border">
          {filtered.slice(0, 60).map((d) => (
            <Link
              key={d.id}
              to={`/disclosures/${d.id}`}
              className="flex items-start justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-secondary/50"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono font-bold text-primary">
                    {d.ticker}
                  </span>
                  <span className="rounded bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground">
                    {isAr ? DISCLOSURE_CATEGORY_AR[d.category] : d.category}
                  </span>
                  <span className="font-mono text-muted-foreground" dir="ltr">
                    {d.date} · {d.time}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-medium">{isAr ? d.titleAr : d.title}</div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {isAr ? d.summaryAr : d.summary}
                </p>
              </div>
              <FileText className="mt-1 size-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </SectionCard>
    </>
  )
}
