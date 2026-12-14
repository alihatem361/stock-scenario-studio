import {
  DISCLOSURE_CATEGORY_AR,
  fmt,
  getCompanyIntel,
  getSectorBenchmarks,
} from '@/data/company-intel'
import { COMPANIES } from '@/data/market'

export type EvidenceView =
  | { kind: 'financials'; ticker: string }
  | { kind: 'growth'; ticker: string }
  | { kind: 'dividends'; ticker: string }
  | { kind: 'ownership'; ticker: string }
  | { kind: 'disclosures'; ticker: string }
  | { kind: 'compare'; tickers: [string, string] }

export function detectTickers(query: string): string[] {
  const upper = query.toUpperCase()
  const found: string[] = []
  for (const c of COMPANIES) {
    if (
      upper.includes(c.ticker) ||
      query.toLowerCase().includes(c.name.toLowerCase().split(' ')[0]) ||
      query.includes(c.nameAr.split(' ')[0])
    ) {
      if (!found.includes(c.ticker)) found.push(c.ticker)
    }
  }
  return found
}

export function generateAgentReply(
  query: string,
  tr: <T = string>(en: T, ar: T) => T,
  fallbackTicker = 'COMI'
): { text: string; view: EvidenceView } {
  const q = query.toLowerCase()
  const has = (...words: string[]) => words.some((w) => q.includes(w))
  const foundTickers = detectTickers(query)
  const ticker = foundTickers[0] ?? fallbackTicker
  const intel = getCompanyIntel(ticker) ?? getCompanyIntel('COMI')!
  const bench = getSectorBenchmarks(intel.company.sector)
  const latestInc = intel.annual.income[0]
  const prevInc = intel.annual.income[1]

  if (has('safe', 'portfolio', 'أمان', 'محفظت', 'ملخص', 'summarize', 'لخص')) {
    const leaders = ['COMI', 'ORAS', 'ABUK', 'TMGH'].flatMap((ticker) =>
      COMPANIES.filter((company) => company.ticker === ticker)
    )
    const leaderPrices = leaders.map((company) => `${company.ticker} at ${company.price.toFixed(2)} EGP`).join(', ')
    const leaderPricesAr = leaders
      .map((company) => `${company.ticker} عند ${company.price.toFixed(2)} جنيه`)
      .join('، ')
    return {
      text: tr(
        `Fact: Your watched EGX leaders (${leaderPrices}) remain well-capitalized, with ORAS, ABUK, and TMGH providing direct USD cash-flow protection.\n\nAnalysis: Combining banking NIM leaders (COMI, ADIB) with USD exporters/regional earners (ORAS, ABUK, MFPC, TMGH) keeps your portfolio resilient against both EGP swings and rate moves.\n\nInterpretation: Portfolio health summary is illustrative from the Stockscene dataset and is not individualized advice.`,
        `الواقعة: أبرز أسهم متابعتك في البورصة المصرية (${leaderPricesAr}) تتمتع بمراكز مالية قوية، مع تدفقات دولارية مباشرة في ORAS وABUK وTMGH.\n\nالتحليل: الجمع بين قياديات البنوك المستفيدة من الفائدة (COMI وADIB) وشركات التصدير والدخل الدولاري (ORAS وABUK وMFPC وTMGH) يمنح محفظتك توازناً قوياً ضد تقلبات الصرف والفائدة.\n\nالتفسير: ملخص صحة المحفظة توضيحي من بيانات Stockscene وليس نصيحة استثمارية فردية.`
      ),
      view: { kind: 'compare', tickers: ['COMI', 'ORAS'] },
    }
  }

  if (has('hedge', 'dollar', 'pound', 'usd', 'تحوط', 'دولار', 'جنيه')) {
    return {
      text: tr(
        `Fact: ORAS (USD reporting & US/GCC backlog), ABUK (USD fertilizer exports), and TMGH (regional USD presales & luxury hospitality) carry the strongest FX-hedge profiles in our 13-stock EGX radar.\n\nAnalysis: Hard-currency revenues expand in EGP terms when the pound weakens, offsetting domestic cost inflation. ORAS trades at ${getCompanyIntel('ORAS')?.company.pe}x P/E and ABUK at ${getCompanyIntel('ABUK')?.company.pe}x P/E.\n\nInterpretation: FX sensitivity classification is descriptive from our structured sample dataset and is not investment advice.`,
        `الواقعة: تتصدر أوراسكوم كونستراكشون (ORAS بتقارير وتوزيعات دولارية)، وأبوقير للأسمدة (ABUK بتدفقات تصديرية دولارية)، وطلعت مصطفى (TMGH بمبيعات إقليمية وفنادق دولارية) رادار التحوط الدولاري.\n\nالتحليل: ترتفع الإيرادات المقومة بالعملة الأجنبية بالجنيه عند تراجع سعر الصرف مما يخفف أثر التضخم المحلي. يتداول ORAS عند مضاعف ${getCompanyIntel('ORAS')?.company.pe}x وABUK عند ${getCompanyIntel('ABUK')?.company.pe}x.\n\nالتفسير: تصنيف حساسية العملة وصفي من البيانات التوضيحية وليس توصية استثمارية.`
      ),
      view: { kind: 'compare', tickers: ['ORAS', 'ABUK'] },
    }
  }

  if (has('compare', 'vs', 'versus', 'مقارنة', 'قارن')) {
    const t1 = foundTickers[0] ?? 'COMI'
    const t2 = foundTickers[1] ?? (t1 === 'COMI' ? 'ORAS' : 'COMI')
    const c1 = getCompanyIntel(t1)!.company
    const c2 = getCompanyIntel(t2)!.company
    return {
      text: tr(
        `Fact: ${c1.ticker} trades at ${c1.price.toFixed(2)} EGP (P/E ${c1.pe}x, ROE ${c1.roe}%, Div ${c1.dividend}%) versus ${c2.ticker} at ${c2.price.toFixed(2)} EGP (P/E ${c2.pe}x, ROE ${c2.roe}%, Div ${c2.dividend}%).\n\nAnalysis: ${c1.pe < c2.pe ? c1.ticker : c2.ticker} carries the lower earnings multiple while ${c1.roe > c2.roe ? c1.ticker : c2.ticker} posts the higher return on equity.\n\nInterpretation: Side-by-side metrics illustrate relative valuation and profitability within the sample dataset, not a buy or sell rating.`,
        `الواقعة: يتداول ${c1.ticker} عند ${c1.price.toFixed(2)} جنيه (مكرر ${c1.pe}x، عائد حقوق ملكية ${c1.roe}%، توزيعات ${c1.dividend}%) مقابل ${c2.ticker} عند ${c2.price.toFixed(2)} جنيه (مكرر ${c2.pe}x، عائد ${c2.roe}%، توزيعات ${c2.dividend}%).\n\nالتحليل: يتمتع ${c1.pe < c2.pe ? c1.ticker : c2.ticker} بمضاعف ربحية أقل بينما يحقق ${c1.roe > c2.roe ? c1.ticker : c2.ticker} عائداً أعلى على حقوق الملكية.\n\nالتفسير: الأرقام المقارنة توضح التقييم النسبي والربحية في البيانات التوضيحية وليست توصية بيع أو شراء.`
      ),
      view: { kind: 'compare', tickers: [t1, t2] },
    }
  }

  if (has('dividend', 'yield', 'payout', 'توزيع', 'عائد')) {
    const latestDiv = intel.dividends[0]
    return {
      text: latestDiv
        ? tr(
            `Fact: ${intel.company.ticker} approved its latest dividend of ${latestDiv.perShare} EGP/share with record date ${latestDiv.recordDate}.\n\nAnalysis: At the current price this represents a trailing yield of ~${intel.company.dividend}% versus the ${intel.company.sector} sector average of ${bench.dividend}%.\n\nInterpretation: Dividend history in this dataset is illustrative and does not predict future distributions.`,
            `الواقعة: اعتمدت ${intel.company.ticker} آخر توزيع بقيمة ${latestDiv.perShare} جنيه للسهم، وتاريخ الاستحقاق ${latestDiv.recordDate}.\n\nالتحليل: عند السعر الحالي يمثل ذلك عائدًا تاريخيًا نحو ${intel.company.dividend}% مقابل متوسط قطاعي ${bench.dividend}%.\n\nالتفسير: سجل التوزيعات هنا توضيحي ولا يتنبأ بتوزيعات مستقبلية.`
          )
        : tr(
            `Fact: no distributions are recorded for ${intel.company.ticker} in the sample dataset.\n\nAnalysis: the dividend criterion cannot be evaluated for this company.\n\nInterpretation: absence of data is shown as unavailable rather than as a zero.`,
            `الواقعة: لا توجد توزيعات مسجلة لـ ${intel.company.ticker} في البيانات التوضيحية.\n\nالتحليل: لا يمكن تقييم معيار التوزيعات لهذه الشركة.\n\nالتفسير: غياب البيانات يُعرض كغير متاح وليس كصفر.`
          ),
      view: { kind: 'dividends', ticker: intel.company.ticker },
    }
  }

  if (has('ownership', 'shareholder', 'float', 'ملكية', 'مساهم')) {
    const top = intel.shareholders[0]
    return {
      text: tr(
        `Fact: the largest disclosed holder of ${intel.company.ticker} is ${top.name} at ${top.pct}%, with a free float of ${intel.ownership.freeFloat}%.\n\nAnalysis: foreign ownership stands at ${intel.ownership.foreign}% and management holds ${intel.ownership.management}%.\n\nInterpretation: ownership concentration affects liquidity and is a structural characteristic, not a valuation signal.`,
        `الواقعة: أكبر مالك معلن في ${intel.company.ticker} هو ${top.name} بنسبة ${top.pct}%، والأسهم الحرة ${intel.ownership.freeFloat}%.\n\nالتحليل: الملكية الأجنبية ${intel.ownership.foreign}% وملكية الإدارة ${intel.ownership.management}%.\n\nالتفسير: تركّز الملكية يؤثر على السيولة وهو خاصية هيكلية وليس إشارة تقييم.`
      ),
      view: { kind: 'ownership', ticker: intel.company.ticker },
    }
  }

  if (has('disclosure', 'filing', 'news', 'إفصاح', 'خبر')) {
    const latest = intel.disclosures[0]
    return {
      text: tr(
        `Fact: the most recent disclosure for ${intel.company.ticker} is a ${latest.category.toLowerCase()} item published ${latest.date}: ${latest.title}.\n\nAnalysis: ${latest.ai.analysis}\n\nInterpretation: ${latest.ai.interpretation}`,
        `الواقعة: أحدث إفصاح لـ ${intel.company.ticker} ضمن تصنيف "${DISCLOSURE_CATEGORY_AR[latest.category]}" نُشر في ${latest.date}: ${latest.titleAr}.\n\nالتحليل: ${latest.aiAr.analysis}\n\nالتفسير: ${latest.aiAr.interpretation}`
      ),
      view: { kind: 'disclosures', ticker: intel.company.ticker },
    }
  }

  if (has('growth', 'revenue', 'trend', 'نمو', 'إيراد')) {
    const yoy = fmt.yoy(latestInc.revenue, prevInc.revenue)
    return {
      text: tr(
        `Fact: ${intel.company.ticker} reported revenue of ${fmt.money(latestInc.revenue)}M EGP in ${latestInc.period} versus ${fmt.money(prevInc.revenue)}M in ${prevInc.period} (${yoy}% change), with net income of ${fmt.money(latestInc.netIncome)}M.\n\nAnalysis: growth of ${intel.company.revenueGrowth}% compares with a sector average of ${bench.revenueGrowth}%.\n\nInterpretation: the trend describes reported history in the sample dataset and is not a forecast.`,
        `الواقعة: سجلت ${intel.company.ticker} إيرادات ${fmt.money(latestInc.revenue)} مليون جنيه في ${latestInc.period} مقابل ${fmt.money(prevInc.revenue)} مليون في ${prevInc.period} (تغير ${yoy}%)، بصافي ربح ${fmt.money(latestInc.netIncome)} مليون.\n\nالتحليل: نمو ${intel.company.revenueGrowth}% مقابل متوسط قطاعي ${bench.revenueGrowth}%.\n\nالتفسير: الاتجاه يصف تاريخًا معلنًا في البيانات التوضيحية وليس توقعًا.`
      ),
      view: { kind: 'growth', ticker: intel.company.ticker },
    }
  }

  return {
    text: tr(
      `Fact: ${intel.company.ticker} last reported revenue of ${fmt.money(latestInc.revenue)}M EGP, net income of ${fmt.money(latestInc.netIncome)}M and EPS of ${latestInc.eps} for ${latestInc.period}; total assets were ${fmt.money(intel.annual.balance[0]?.totalAssets)}M against equity of ${fmt.money(intel.annual.balance[0]?.equity)}M.\n\nAnalysis: it trades at ${intel.company.pe}x earnings versus a sector average of ${bench.pe}x, with ROE of ${intel.company.roe}% versus ${bench.roe}%.\n\nInterpretation: these are criteria readings from the structured sample dataset, not investment advice.`,
      `الواقعة: آخر نتائج ${intel.company.ticker} تُظهر إيرادات ${fmt.money(latestInc.revenue)} مليون جنيه وصافي ربح ${fmt.money(latestInc.netIncome)} مليون وربحية سهم ${latestInc.eps} عن ${latestInc.period}، بإجمالي أصول ${fmt.money(intel.annual.balance[0]?.totalAssets)} مليون مقابل حقوق ملكية ${fmt.money(intel.annual.balance[0]?.equity)} مليون.\n\nالتحليل: تتداول عند ${intel.company.pe} مرة من الأرباح مقابل متوسط قطاعي ${bench.pe} مرة، بعائد على حقوق الملكية ${intel.company.roe}% مقابل ${bench.roe}%.\n\nالتفسير: هذه قراءات معايير من بيانات توضيحية وليست نصيحة استثمارية.`
    ),
    view: { kind: 'financials', ticker: intel.company.ticker },
  }
}
