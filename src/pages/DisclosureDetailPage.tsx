import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Bot } from 'lucide-react'
import { Button, SectionCard } from '@/components/ui/Primitives'
import { DISCLOSURE_CATEGORY_AR, getDisclosureById } from '@/data/company-intel'
import { useThemeLang } from '@/lib/theme-lang'

export function DisclosureDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'
  const d = getDisclosureById(id)

  if (!d) {
    return (
      <div className="py-12">
        <p className="text-sm text-muted-foreground">
          {tr(
            'This disclosure is not available in the sample dataset.',
            'هذا الإفصاح غير متاح في البيانات التوضيحية.'
          )}
        </p>
        <Link to="/disclosures" className="mt-4 inline-block text-sm text-primary hover:underline">
          {tr('Back to disclosure centre', 'العودة إلى مركز الإفصاحات')}
        </Link>
      </div>
    )
  }

  const ai = isAr ? d.aiAr : d.ai
  const body = isAr ? d.bodyAr : d.body

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to="/disclosures"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5 rtl:-scale-x-100" />
        {tr('Back to disclosure centre', 'العودة إلى مركز الإفصاحات')}
      </Link>

      <div className="border-b border-border pb-5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            to={`/stocks/${d.ticker}`}
            className="rounded border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono font-bold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            {d.ticker}
          </Link>
          <span className="rounded bg-secondary px-2 py-0.5 text-muted-foreground">
            {isAr ? DISCLOSURE_CATEGORY_AR[d.category] : d.category}
          </span>
          <span className="font-mono text-muted-foreground" dir="ltr">
            {d.date} · {d.time}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold md:text-3xl">{isAr ? d.titleAr : d.title}</h1>
        <p className="mt-2 text-xs text-muted-foreground">{isAr ? d.sourceAr : d.source}</p>
      </div>

      <SectionCard title={tr('Disclosure text', 'نص الإفصاح')}>
        <div className="space-y-3 p-5 text-sm leading-7">
          {body.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title={tr('AI reading of this disclosure', 'قراءة الذكاء الاصطناعي لهذا الإفصاح')}
        action={
          <Button
            size="sm"
            onClick={() => navigate(`/ai?ticker=${d.ticker}&disclosureId=${d.id}`)}
          >
            <Bot className="size-3.5" />
            {tr('Ask agent about this', 'اسأل الوكيل عن هذا')}
          </Button>
        }
      >
        <div className="space-y-4 p-5 text-sm">
          <div className="border-s-2 border-sky-500 ps-3">
            <div className="text-[11px] font-bold uppercase text-sky-500">
              {tr('Fact', 'الواقعة')}
            </div>
            <p className="mt-1 text-muted-foreground">{ai.fact}</p>
          </div>
          <div className="border-s-2 border-primary ps-3">
            <div className="text-[11px] font-bold uppercase text-primary">
              {tr('Analysis', 'التحليل')}
            </div>
            <p className="mt-1 text-muted-foreground">{ai.analysis}</p>
          </div>
          <div className="border-s-2 border-warning ps-3">
            <div className="text-[11px] font-bold uppercase text-warning">
              {tr('Interpretation', 'التفسير')}
            </div>
            <p className="mt-1 text-muted-foreground">{ai.interpretation}</p>
          </div>

          <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 text-xs font-semibold text-muted-foreground">
                {tr('Metrics potentially affected', 'المؤشرات المتأثرة')}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ai.affected.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold text-muted-foreground">
                {tr('Statements to review', 'القوائم المقترح مراجعتها')}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ai.review.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  )
}
