import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Clock, PenLine } from 'lucide-react'
import { BLOG_CATEGORIES, getBlogPost, getRelatedPosts } from '@/data/blog'
import { useThemeLang } from '@/lib/theme-lang'

export function BlogPostPage() {
  const { slug = '' } = useParams()
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const post = getBlogPost(slug)

  if (!post) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <h1 className="text-2xl font-semibold">{tr('Article not found', 'المقال غير موجود')}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {tr(
            'This article is not available. Return to the journal to browse other notes.',
            'هذا المقال غير متاح. عد إلى المدونة لاستعراض باقي المقالات.'
          )}
        </p>
        <Link to="/blog" className="mt-6 inline-block text-sm text-primary hover:underline">
          {tr('Back to the journal', 'العودة إلى المدونة')}
        </Link>
      </div>
    )
  }

  const related = getRelatedPosts(post)
  const paragraphs = isAr ? post.bodyAr : post.body
  const cat = BLOG_CATEGORIES.find((c) => c.key === post.category)
  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleDateString(isAr ? 'ar-EG' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to="/blog"
        className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5 rtl:-scale-x-100" />
        {tr('Back to the journal', 'العودة إلى المدونة')}
      </Link>

      <span className="inline-block rounded border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-primary">
        {isAr ? (cat?.labelAr ?? post.category) : (cat?.label ?? post.category)}
      </span>

      <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
        {isAr ? post.titleAr : post.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-border pb-5 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <PenLine className="size-3.5" />
          {isAr ? post.authorAr : post.author}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays className="size-3.5" />
          {fmtDate(post.date)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" />
          {post.readMinutes} {tr('min read', 'دقائق قراءة')}
        </span>
      </div>

      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        {isAr ? post.excerptAr : post.excerpt}
      </p>

      <div className="mt-6 space-y-5 text-base leading-8">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <p className="mt-8 rounded-lg border border-warning/30 bg-warning/10 p-4 text-xs leading-relaxed text-warning">
        {tr(
          'Educational research content based on an illustrative sample dataset. Historical performance is not indicative of future results, and this is not individualized investment advice.',
          'محتوى بحثي تعليمي مبني على بيانات توضيحية. الأداء التاريخي ليس مؤشراً على النتائج المستقبلية، وهذا لا يُعد نصيحة استثمارية فردية.'
        )}
      </p>

      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-sm font-semibold uppercase text-muted-foreground">
            {tr('Related articles', 'مقالات ذات صلة')}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/blog/${r.slug}`}
                className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <h3 className="text-base font-semibold leading-snug">
                  {isAr ? r.titleAr : r.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                  {isAr ? r.excerptAr : r.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}
