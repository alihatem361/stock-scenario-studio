import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, RotateCcw, TrendingDown, TrendingUp } from 'lucide-react'
import { Button, ChangeBadge, PageHeader, SectionCard } from '@/components/ui/Primitives'
import {
  CORRELATION_ASSETS,
  CORRELATION_MATRIX,
  generateScenarioNarrative,
  getCorrelationNote,
  MACRO_SCENARIOS,
  simulateIndexImpacts,
  simulateSectorImpacts,
  simulateStockImpacts,
  type MacroDrivers,
} from '@/data/macro-simulator'
import { useThemeLang } from '@/lib/theme-lang'

const fmtSignedPct = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`
const signColor = (v: number) => (v >= 0 ? 'text-positive' : 'text-negative')

function ImpactBar({ value }: { value: number }) {
  const width = Math.min(Math.abs(value) * 12, 100)
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${
          value >= 0 ? 'bg-positive' : 'bg-negative'
        }`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}

function DriverSlider({
  label,
  unit,
  min,
  max,
  step,
  value,
  onChange,
  hint,
}: {
  label: string
  unit: string
  min: number
  max: number
  step: number
  value: number
  onChange: (v: number) => void
  hint: string
}) {
  return (
    <div className="border-b border-border p-4 last:border-b-0">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <label className="min-w-0 text-xs font-semibold">{label}</label>
        <div dir="ltr" className={`shrink-0 font-mono text-sm font-semibold ${signColor(value)}`}>
          {value >= 0 ? '+' : ''}
          {value}
          {unit}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-primary/20 accent-primary"
      />
      <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{hint}</p>
    </div>
  )
}

function CrossMarketHeatmap({
  indices,
  sectors,
  companies,
}: {
  indices: ReturnType<typeof simulateIndexImpacts>
  sectors: ReturnType<typeof simulateSectorImpacts>
  companies: ReturnType<typeof simulateStockImpacts>
}) {
  const { lang } = useThemeLang()
  const [view, setView] = useState<'sectors' | 'indices' | 'companies'>('sectors')

  const tileColor = (v: number) =>
    v >= 3
      ? 'bg-positive text-background border-positive'
      : v >= 1.5
        ? 'bg-positive/70 text-background border-positive/70'
        : v > 0
          ? 'bg-positive/15 text-positive border-positive/30'
          : v === 0
            ? 'bg-muted/40 text-muted-foreground border-border/40'
            : v > -1.5
              ? 'bg-negative/15 text-negative border-negative/30'
              : v > -3
                ? 'bg-negative/70 text-background border-negative/70'
                : 'bg-negative text-background border-negative'

  return (
    <section
      className="min-w-0 border-y border-border py-5"
      aria-label={lang === 'ar' ? 'الخريطة الحرارية' : 'Sensitivity heatmap'}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            {lang === 'ar'
              ? 'الخريطة الحرارية المتقاطعة (Cross-Market Heatmap)'
              : 'Cross-Market Sensitivity Heatmap'}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {lang === 'ar'
              ? 'الأثر التقديري للسيناريو الحالي · بيانات تجريبية'
              : 'Estimated impact of the current scenario · Synthetic demo data'}
          </p>
        </div>

        <div className="inline-flex rounded-md border border-border bg-background/50 p-1 text-xs">
          {(['sectors', 'indices', 'companies'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setView(tab)}
              aria-pressed={view === tab}
              className={`rounded-sm px-3 py-1 font-medium transition-all ${
                view === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab === 'sectors' && (lang === 'ar' ? 'القطاعات' : 'Sectors')}
              {tab === 'indices' && (lang === 'ar' ? 'المؤشرات' : 'Indices')}
              {tab === 'companies' && (lang === 'ar' ? 'الشركات' : 'Equities')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {view === 'sectors' &&
          sectors.map((s) => (
            <div
              key={s.name}
              className={`flex min-h-[95px] flex-col justify-between rounded-md border p-4 transition-transform duration-200 hover:scale-[1.02] ${tileColor(s.impact)}`}
            >
              <div className="truncate text-xs font-medium opacity-90">
                {lang === 'ar' ? s.nameAr : s.name}
              </div>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <span dir="ltr" className="font-mono text-lg font-bold">
                  {fmtSignedPct(s.impact)}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                  {s.impact > 0 ? 'BULL' : s.impact < 0 ? 'BEAR' : 'FLAT'}
                </span>
              </div>
            </div>
          ))}

        {view === 'indices' &&
          indices.map((idx) => (
            <div
              key={idx.name}
              className={`flex min-h-[95px] flex-col justify-between rounded-md border p-4 transition-transform duration-200 hover:scale-[1.02] ${tileColor(idx.impact)}`}
            >
              <div>
                <span className="block text-[10px] opacity-70">
                  {lang === 'ar' ? idx.regionAr : idx.region}
                </span>
                <span className="mt-0.5 block truncate text-xs font-semibold">{idx.name}</span>
              </div>
              <div dir="ltr" className="mt-2 font-mono text-lg font-bold">
                {fmtSignedPct(idx.impact)}
              </div>
            </div>
          ))}

        {view === 'companies' &&
          companies.slice(0, 15).map((item) => (
            <Link
              key={item.company.ticker}
              to={`/stocks/${item.company.ticker}`}
              className={`flex min-h-[90px] flex-col justify-between rounded-md border p-3 transition-transform duration-200 hover:scale-[1.02] ${tileColor(item.impact)}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold">{item.company.ticker}</span>
                <span className="truncate text-[10px] opacity-70">
                  {lang === 'ar' ? item.company.sectorAr : item.company.sector}
                </span>
              </div>
              <div className="mt-1 truncate text-[11px] opacity-80">
                {lang === 'ar' ? item.company.nameAr : item.company.name}
              </div>
              <div dir="ltr" className="mt-1 font-mono text-base font-bold">
                {fmtSignedPct(item.impact)}
              </div>
            </Link>
          ))}
      </div>
    </section>
  )
}

function CorrelationMatrixSection() {
  const { lang } = useThemeLang()
  const [selected, setSelected] = useState<[string, string]>(['brent', 'tasi'])

  const cellClass = (v: number) =>
    v === 1
      ? 'bg-primary/20 text-foreground font-bold'
      : v > 0.5
        ? 'bg-positive/25 text-positive font-semibold'
        : v > 0.2
          ? 'bg-positive/10 text-positive'
          : v > -0.2
            ? 'bg-muted/30 text-muted-foreground'
            : v > -0.5
              ? 'bg-negative/10 text-negative'
              : 'bg-negative/25 text-negative font-semibold'

  const labelOf = (id: string) => {
    const a = CORRELATION_ASSETS.find((x) => x.id === id)
    return a ? (lang === 'ar' ? a.nameAr : a.name) : id
  }

  const pairNote = getCorrelationNote(selected[0], selected[1])
  const selectedVal = CORRELATION_MATRIX[selected[0]]?.[selected[1]] ?? 0

  return (
    <section
      className="min-w-0 border-y border-border py-5"
      aria-label={lang === 'ar' ? 'مصفوفة الارتباط' : 'Correlation matrix'}
    >
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground">
          {lang === 'ar' ? 'مصفوفة ترابط الأسواق التقديرية' : 'Cross-Asset Correlation Matrix'}
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {lang === 'ar'
            ? 'معاملات تقديرية توضيحية لارتباط بيرسون (r)، وليست محسوبة من بيانات أسبوعية موثقة لثلاث سنوات. الارتباط لا يعني السببية.'
            : 'Illustrative Pearson (r) estimates, not calculated from verified 3-year weekly data. Correlation does not imply causation.'}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center text-xs">
          <thead>
            <tr>
              <th className="p-2 text-start font-medium text-muted-foreground" />
              {CORRELATION_ASSETS.map((col) => (
                <th
                  key={col.id}
                  className="whitespace-nowrap p-2 font-medium text-muted-foreground"
                >
                  {lang === 'ar' ? col.nameAr : col.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CORRELATION_ASSETS.map((row) => (
              <tr key={row.id}>
                <td className="whitespace-nowrap p-2 text-start font-medium text-foreground">
                  {lang === 'ar' ? row.nameAr : row.name}
                </td>
                {CORRELATION_ASSETS.map((col) => {
                  const val = CORRELATION_MATRIX[row.id]?.[col.id] ?? 0
                  const active =
                    (selected[0] === row.id && selected[1] === col.id) ||
                    (selected[0] === col.id && selected[1] === row.id)
                  return (
                    <td key={col.id} className="p-1">
                      <button
                        type="button"
                        dir="ltr"
                        aria-pressed={active}
                        onClick={() => setSelected([row.id, col.id])}
                        className={`mx-auto flex h-9 w-14 items-center justify-center rounded-md font-mono text-xs transition-all ${cellClass(val)} ${
                          active
                            ? 'z-10 scale-105 ring-2 ring-primary ring-offset-1 ring-offset-background'
                            : 'hover:brightness-125'
                        }`}
                      >
                        {val > 0 && val !== 1 ? `+${val.toFixed(2)}` : val.toFixed(2)}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        aria-live="polite"
        className="mt-4 min-h-24 border-s-2 border-primary bg-primary/5 p-3.5 text-xs text-foreground/90"
      >
        <div className="mb-1 flex flex-wrap items-center gap-2 font-semibold text-primary">
          <span>{labelOf(selected[0])}</span>
          <span>⟷</span>
          <span>{labelOf(selected[1])}</span>
          <span dir="ltr" className="font-mono text-muted-foreground">
            (r = {selectedVal.toFixed(2)})
          </span>
        </div>
        <p className="leading-relaxed text-muted-foreground">
          {selected[0] === selected[1]
            ? lang === 'ar'
              ? 'ارتباط الأصل بنفسه يساوي 1 بالتعريف، ولا يقدم دليلاً على التنويع.'
              : 'An asset correlates with itself at 1 by definition; this provides no diversification evidence.'
            : pairNote
              ? lang === 'ar'
                ? pairNote.ar
                : pairNote.en
              : lang === 'ar'
                ? 'تأثير غير مباشر يتفاعل مع دورات السيولة الإجمالية وأسعار الصرف.'
                : 'Indirect macro transmission channel interacting with global liquidity conditions.'}
        </p>
      </div>
    </section>
  )
}

export function SimulatorPage() {
  const { lang, t, tr } = useThemeLang()
  const [presetId, setPresetId] = useState(MACRO_SCENARIOS[0].id)
  const [drivers, setDrivers] = useState<MacroDrivers>(MACRO_SCENARIOS[0].drivers)

  const selectPreset = (id: string) => {
    const found = MACRO_SCENARIOS.find((p) => p.id === id)
    if (found) {
      setPresetId(id)
      setDrivers(found.drivers)
    }
  }

  const updateDriver = (key: keyof MacroDrivers, val: number) => {
    setPresetId('custom')
    setDrivers((prev) => ({ ...prev, [key]: val }))
  }

  const resetDrivers = () => {
    setPresetId('custom')
    setDrivers({ rate: 0, oil: 0, usd: 0 })
  }

  const indices = useMemo(() => simulateIndexImpacts(drivers), [drivers])
  const sectors = useMemo(() => simulateSectorImpacts(drivers), [drivers])
  const companies = useMemo(() => simulateStockImpacts(drivers), [drivers])
  const narrative = useMemo(() => generateScenarioNarrative(drivers, lang), [drivers, lang])

  const winners = companies.slice(0, 5)
  const losers = companies.slice(-5).reverse()

  return (
    <div>
      <PageHeader
        eyebrow={tr('MACRO SCENARIO ENGINE', 'محرك السيناريوهات الاقتصادية')}
        title={tr('Macro Scenario Simulator', 'محاكي السيناريوهات الاقتصادية الكلية')}
        description={tr(
          'Move the policy rate, crude and the dollar, then read the modelled impact across indices, sectors and single names. Output comes from an illustrative sensitivity model, not live prices or forecasts.',
          'حرّك سعر الفائدة والنفط والدولار، ثم اقرأ الأثر المقدّر على المؤشرات والقطاعات والأسهم. النتائج صادرة عن نموذج حساسية توضيحي، وليست أسعارًا لحظية ولا تنبؤات.'
        )}
        action={
          <span className="rounded-sm border border-warning/30 bg-warning/10 px-2 py-1 text-[10px] font-bold text-warning">
            {t('demo')}
          </span>
        }
      />

      <SectionCard
        title={tr('Preset scenarios', 'السيناريوهات الجاهزة')}
        subtitle={tr(
          'One click loads the driver set behind each scenario.',
          'نقرة واحدة تُحمّل محرّكات كل سيناريو.'
        )}
        className="mb-6"
      >
        <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
          {MACRO_SCENARIOS.map((s) => {
            const active = s.id === presetId
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectPreset(s.id)}
                className={`rounded-md border p-3 text-start transition-colors ${
                  active ? 'border-primary bg-primary/10' : 'border-border hover:bg-secondary'
                }`}
              >
                <div className="text-sm font-semibold">{tr(s.name, s.nameAr)}</div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                  {tr(s.summary, s.summaryAr)}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] text-muted-foreground">
                  <span className="rounded-sm bg-secondary px-1.5 py-0.5">
                    {tr('Rate', 'الفائدة')}{' '}
                    <span dir="ltr">
                      {s.drivers.rate >= 0 ? '+' : ''}
                      {s.drivers.rate} bps
                    </span>
                  </span>
                  <span className="rounded-sm bg-secondary px-1.5 py-0.5">
                    {tr('Brent', 'برنت')} <span dir="ltr">{fmtSignedPct(s.drivers.oil)}</span>
                  </span>
                  <span className="rounded-sm bg-secondary px-1.5 py-0.5">
                    {tr('USD', 'الدولار')} <span dir="ltr">{fmtSignedPct(s.drivers.usd)}</span>
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </SectionCard>

      <div className="mb-6 min-w-0">
        <CrossMarketHeatmap indices={indices} sectors={sectors} companies={companies} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <div className="space-y-6">
          <SectionCard
            title={tr('Drivers', 'محرّكات السيناريو')}
            subtitle={tr(
              'Adjust freely to build a custom scenario.',
              'عدّل بحرية لبناء سيناريو مخصص.'
            )}
            action={
              <Button variant="ghost" size="sm" onClick={resetDrivers}>
                <RotateCcw className="size-3.5" />
                {tr('Reset', 'تصفير')}
              </Button>
            }
          >
            <DriverSlider
              label={tr('US policy rate (bps)', 'سعر الفائدة الأمريكي (نقطة أساس)')}
              unit=" bps"
              min={-100}
              max={100}
              step={5}
              value={drivers.rate}
              onChange={(v) => updateDriver('rate', v)}
              hint={tr(
                'Higher rates reprice discount rates: pressure on long-duration growth and real estate, wider margins for banks.',
                'ارتفاع الفائدة يعيد تسعير معدل الخصم: ضغط على النمو طويل الأجل والعقارات، واتساع هوامش البنوك.'
              )}
            />
            <DriverSlider
              label={tr('Brent crude (%)', 'خام برنت (%)')}
              unit="%"
              min={-30}
              max={30}
              step={1}
              value={drivers.oil}
              onChange={(v) => updateDriver('oil', v)}
              hint={tr(
                'Crude flows through to petrochemical revenue and to industrial and transport input costs.',
                'حركة النفط تنتقل إلى إيرادات البتروكيماويات وإلى تكاليف الصناعة والنقل.'
              )}
            />
            <DriverSlider
              label={tr('Dollar strength (%)', 'قوة الدولار (%)')}
              unit="%"
              min={-10}
              max={10}
              step={0.5}
              value={drivers.usd}
              onChange={(v) => updateDriver('usd', v)}
              hint={tr(
                'A firmer dollar raises imported-input costs and slows foreign portfolio flows into frontier markets.',
                'قوة الدولار ترفع كلفة المستلزمات المستوردة وتبطئ تدفقات المحافظ الأجنبية للأسواق الناشئة.'
              )}
            />
          </SectionCard>

          <SectionCard
            title={tr('Sector impact', 'أثر القطاعات')}
            subtitle={tr(
              'Modelled move per sector under the current drivers.',
              'الحركة المقدّرة لكل قطاع وفق المحرّكات الحالية.'
            )}
          >
            <div className="divide-y divide-border">
              {sectors.map((s) => (
                <div key={s.name} className="p-3">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                    <div className="min-w-0 truncate text-xs">{tr(s.name, s.nameAr)}</div>
                    <div
                      dir="ltr"
                      className={`shrink-0 font-mono text-xs font-semibold ${signColor(s.impact)}`}
                    >
                      {fmtSignedPct(s.impact)}
                    </div>
                  </div>
                  <div className="mt-2">
                    <ImpactBar value={s.impact} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard
            title={tr('Index impact', 'أثر المؤشرات')}
            subtitle={tr(
              'Global and regional benchmarks under this scenario.',
              'المؤشرات العالمية والإقليمية وفق هذا السيناريو.'
            )}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
              {indices.map((idx) => (
                <div key={idx.name} className="border-b border-e border-border p-4">
                  <div className="text-[10px] uppercase text-muted-foreground">
                    {tr(idx.region, idx.regionAr)}
                  </div>
                  <div className="mt-1 truncate text-sm font-semibold">{idx.name}</div>
                  <div
                    dir="ltr"
                    className={`mt-2 font-mono text-xl font-semibold ${signColor(idx.impact)}`}
                  >
                    {fmtSignedPct(idx.impact)}
                  </div>
                  <div className="mt-2">
                    <ImpactBar value={idx.impact} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard
              title={tr('Winners', 'أبرز الرابحين')}
              subtitle={tr('Most positively exposed names.', 'الأكثر استفادة من السيناريو.')}
              action={<TrendingUp className="size-4 text-positive" />}
            >
              <div className="divide-y divide-border">
                {winners.map((item) => (
                  <Link
                    key={item.company.ticker}
                    to={`/stocks/${item.company.ticker}`}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3 transition-colors hover:bg-secondary"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">
                        <span className="font-mono">{item.company.ticker}</span> ·{' '}
                        {tr(item.company.name, item.company.nameAr)}
                      </div>
                      <div className="truncate text-[11px] text-muted-foreground">
                        {tr(item.company.sector, item.company.sectorAr)}
                      </div>
                    </div>
                    <div className="shrink-0 text-end">
                      <ChangeBadge value={item.impact} />
                      <div dir="ltr" className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                        {item.company.price.toFixed(2)} → {item.fair.toFixed(2)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title={tr('Most exposed', 'أكثر المتضررين')}
              subtitle={tr(
                'Names carrying the scenario risk.',
                'الأسهم الأكثر تحملًا لمخاطر السيناريو.'
              )}
              action={<TrendingDown className="size-4 text-negative" />}
            >
              <div className="divide-y divide-border">
                {losers.map((item) => (
                  <Link
                    key={item.company.ticker}
                    to={`/stocks/${item.company.ticker}`}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-3 transition-colors hover:bg-secondary"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">
                        <span className="font-mono">{item.company.ticker}</span> ·{' '}
                        {tr(item.company.name, item.company.nameAr)}
                      </div>
                      <div className="truncate text-[11px] text-muted-foreground">
                        {tr(item.company.sector, item.company.sectorAr)}
                      </div>
                    </div>
                    <div className="shrink-0 text-end">
                      <ChangeBadge value={item.impact} />
                      <div dir="ltr" className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                        {item.company.price.toFixed(2)} → {item.fair.toFixed(2)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </SectionCard>
          </div>

          <SectionCard
            title={tr('AI scenario read', 'قراءة الذكاء الاصطناعي للسيناريو')}
            subtitle={tr(
              'Transmission channels behind the numbers above.',
              'قنوات انتقال الأثر خلف الأرقام أعلاه.'
            )}
            action={<Bot className="size-4 text-primary" />}
          >
            <div className="space-y-3 p-4">
              {narrative.map((para, idx) => (
                <p key={idx} className="text-sm leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
              <p className="rounded-md border border-warning/30 bg-warning/10 p-3 text-[11px] leading-relaxed text-warning">
                {tr(
                  'Illustrative sample dataset. This is a sensitivity model for research and presentation, not a forecast, a price target or investment advice.',
                  'بيانات توضيحية. هذا نموذج حساسية لأغراض البحث والعرض، وليس تنبؤًا ولا سعرًا مستهدفًا ولا توصية استثمارية.'
                )}
              </p>
            </div>
          </SectionCard>
        </div>
      </div>

      <div className="mt-6 min-w-0">
        <CorrelationMatrixSection />
      </div>
    </div>
  )
}
