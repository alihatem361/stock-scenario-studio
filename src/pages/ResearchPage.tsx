import {
  BarChart3,
  Braces,
  Building2,
  Database,
  LockKeyhole,
  Newspaper,
  ShieldCheck,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/Primitives'
import { useThemeLang } from '@/lib/theme-lang'

export function ResearchPage() {
  const { tr } = useThemeLang()

  const cards = [
    {
      icon: Newspaper,
      title: tr('Institutional Research', 'أبحاث مؤسسية'),
      desc: tr('Analyst-grade company and sector reports', 'تقارير شركات وقطاعات بمستوى المحللين'),
    },
    {
      icon: BarChart3,
      title: tr('Market Reports', 'تقارير السوق'),
      desc: tr('Recurring market intelligence and themes', 'ذكاء سوقي دوري وموضوعات رئيسية'),
    },
    {
      icon: Database,
      title: tr('Data Intelligence', 'ذكاء البيانات'),
      desc: tr('Structured historical global market data', 'بيانات تاريخية منظمة للأسواق العالمية'),
    },
    {
      icon: Braces,
      title: tr('Data API', 'واجهة البيانات'),
      desc: tr('Reliable feeds for financial products', 'تغذية بيانات موثوقة للمنتجات المالية'),
    },
    {
      icon: Building2,
      title: tr('Custom Analytics', 'تحليلات مخصصة'),
      desc: tr('Purpose-built institutional dashboards', 'لوحات مؤسسية مصممة خصيصًا'),
    },
    {
      icon: ShieldCheck,
      title: tr('B2B Solutions', 'حلول الأعمال'),
      desc: tr('Workflows for banks and investment firms', 'تدفقات عمل للبنوك وشركات الاستثمار'),
    },
  ]

  return (
    <>
      <PageHeader
        eyebrow={tr('INSTITUTIONAL ROADMAP', 'خطة المؤسسات')}
        title={tr('Research center', 'مركز الأبحاث')}
        description={tr(
          'The next layer of Stockscene intelligence for institutions, partners and professional research teams.',
          'الطبقة القادمة من ذكاء Stockscene للمؤسسات والشركاء وفرق الأبحاث المهنية.'
        )}
      />

      <div className="mb-8 border-y border-border py-10">
        <div className="flex items-center gap-3 text-warning">
          <LockKeyhole className="size-5" />
          <span className="text-xs font-bold uppercase">
            {tr('Coming soon — Phase 2', 'قريبًا — المرحلة الثانية')}
          </span>
        </div>
        <h2 className="mt-5 max-w-3xl text-3xl font-semibold md:text-5xl">
          {tr(
            'Built for the next generation of emerging-market research.',
            'مبني للجيل القادم من أبحاث الأسواق الناشئة.'
          )}
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          {tr(
            'None of the capabilities below are operational yet. They describe the planned Phase 2 expansion of Stockscene.',
            'لا تعمل أي من الإمكانات التالية حتى الآن، فهي تصف التوسع المخطط في المرحلة الثانية.'
          )}
        </p>
      </div>

      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon
          return (
            <div key={c.title} className="bg-card p-6">
              <Icon className="mb-12 size-6 text-primary" />
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              <span className="mt-4 inline-block rounded border border-warning/30 bg-warning/10 px-2 py-0.5 text-[10px] font-semibold text-warning">
                {tr('PHASE 2', 'المرحلة الثانية')}
              </span>
            </div>
          )
        })}
      </div>
    </>
  )
}
