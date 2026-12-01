import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock, PenLine, Search } from 'lucide-react'
import { Button, Input, PageHeader, SectionCard } from '@/components/ui/Primitives'
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog'
import { useThemeLang } from '@/lib/theme-lang'

function categoryLabel(key: string, isAr: boolean): string {
  const found = BLOG_CATEGORIES.find((c) => c.key === key)
  return isAr ? (found?.labelAr ?? key) : (found?.label ?? key)
}

export function BlogIndexPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(isAr ? 'ar-EG' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  const q = query.trim().toLowerCase()
  const filtered = BLOG_POSTS.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (!q || `${p.title} ${p.titleAr} ${p.excerpt} ${p.excerptAr}`.toLowerCase().includes(q))
  )

  const [featured, ...rest] = filtered

  return (
    <>
      <PageHeader
        eyebrow={tr('STOCKSCENE JOURNAL', 'مدونة ستوك سين')}
        title={tr('Research notes and market thinking', 'مقالات بحثية وقراءات في الأسواق')}
        description={tr(
          'Articles on global and regional markets, AI-assisted research, technical context and portfolio construction — written to explain method, not to give advice.',
          'مقالات عن الأسواق العالمية والإقليمية وأبحاث الذكاء الاصطناعي والتحليل الفني وبناء المحافظ، مكتوبة لشرح المنهج لا لتقديم النصائح.'
        )}
      />

      <div className="mb-5 flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr('Search articles', 'ابحث في المقالات')}
            className="ps-9"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {BLOG_CATEGORIES.map((c) => (
            <Button
              key={c.key}
              size="sm"
              className="whitespace-nowrap"
              variant={category === c.key ? 'default' : 'outline'}
              onClick={() => setCategory(c.key)}
            >
              {isAr ? c.labelAr : c.label}
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <SectionCard title={tr('No articles found', 'لا توجد مقالات')}>
          <p className="p-6 text-sm text-muted-foreground">
            {tr('Try a different keyword or category.', 'جرّب كلمة مفتاحية أو تصنيفاً مختلفاً.')}
          </p>
        </SectionCard>
      )}

      {featured && (
        <Link
          to={`/blog/${featured.slug}`}
          className="mb-4 block overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/40"
        >
          <div className="grid gap-px md:grid-cols-[1.4fr_.6fr]">
            <div className="p-6 md:p-8">
              <span className="inline-block rounded border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-primary">
                {categoryLabel(featured.category, isAr)}
              </span>
              <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-snug md:text-3xl">
                {isAr ? featured.titleAr : featured.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                {isAr ? featured.excerptAr : featured.excerpt}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <PenLine className="size-3.5" />
                  {isAr ? featured.authorAr : featured.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" />
                  {fmtDate(featured.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  {featured.readMinutes} {tr('min read', 'دقائق قراءة')}
                </span>
              </div>
            </div>
            <div className="hidden items-center justify-center border-s border-border bg-secondary/30 p-8 md:flex">
              <span className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {tr('Featured', 'مقال مميز')}
              </span>
            </div>
          </div>
        </Link>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="flex flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <span className="text-[10px] font-semibold uppercase text-primary">
              {categoryLabel(post.category, isAr)}
            </span>
            <h3 className="mt-3 text-lg font-semibold leading-snug">
              {isAr ? post.titleAr : post.title}
            </h3>
            <p className="mt-2 line-clamp-4 text-sm leading-6 text-muted-foreground">
              {isAr ? post.excerptAr : post.excerpt}
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-5 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5" />
                {fmtDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" />
                {post.readMinutes} {tr('min', 'د')}
              </span>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-8 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
        {tr(
          'Articles are educational research content based on an illustrative sample dataset. Nothing here is individualized investment advice.',
          'المقالات محتوى بحثي تعليمي مبني على بيانات توضيحية، ولا يُعد أي منها نصيحة استثمارية فردية.'
        )}
      </p>
    </>
  )
}
