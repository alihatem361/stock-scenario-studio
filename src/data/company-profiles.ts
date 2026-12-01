export interface DetailedCompanyProfile {
  ticker: string
  founded: number
  hqEn: string
  hqAr: string
  ceoEn: string
  ceoAr: string
  website: string
  irEmail: string
  overviewEn: string
  overviewAr: string
  segmentsEn: string[]
  segmentsAr: string[]
  highlightsEn: string[]
  highlightsAr: string[]
  risksEn: string[]
  risksAr: string[]
  fxProfileEn: string
  fxProfileAr: string
}

export const COMPANY_PROFILES: Record<string, DetailedCompanyProfile> = {
  COMI: {
    ticker: 'COMI',
    founded: 1975,
    hqEn: 'Smart Village, Giza, Egypt',
    hqAr: 'القرية الذكية، الجيزة، مصر',
    ceoEn: 'Hisham Ezz Al-Arab (Executive Management)',
    ceoAr: 'الإدارة التنفيذية للبنك التجاري الدولي',
    website: 'www.cibeg.com',
    irEmail: 'ir@cibeg.com',
    overviewEn:
      'Egypt’s largest private-sector commercial bank and the single largest constituent of the EGX 30 index. CIB serves institutional corporates, SMEs, and affluent retail clients across Egypt with a growing East African footprint.',
    overviewAr:
      'أكبر بنك تجاري خاص في مصر وصاحب الوزن النسبي الأكبر في مؤشر EGX 30. يقدم البنك خدمات الشركات والمؤسسات والمشروعات الصغيرة والمتوسطة والتجزئة المصرفية مع توسع إقليمي في شرق إفريقيا.',
    segmentsEn: [
      'Corporate & Institutional Banking',
      'Retail & Wealth Management',
      'Treasury & Sovereign Debt Placements',
      'Digital Banking & Trade Finance',
    ],
    segmentsAr: [
      'الخدمات المصرفية للشركات والمؤسسات',
      'التجزئة المصرفية وإدارة الثروات',
      'الخزانة وتوظيفات أدوات الدين السيادي',
      'الخدمات المصرفية الرقمية وتمويل التجارة',
    ],
    highlightsEn: [
      'Industry-leading net interest margins (NIM) supported by strong low-cost CASA deposit base.',
      'High Tier-1 capital adequacy ratio and conservative provisioning coverage.',
      'Top institutional liquidity bellwether on the Egyptian Exchange.',
    ],
    highlightsAr: [
      'هوامش فائدة صافية (NIM) رائدة مدعومة بقاعدة ودائع منخفضة التكلفة.',
      'معدل كفاية رأس مال قوي وتغطية مخصصات متحفظة.',
      'السهم القيادي الأول للسيولة المؤسسية الأجنبية والمحلية في البورصة المصرية.',
    ],
    risksEn: [
      'Sovereign debt concentration in treasury holdings.',
      'Potential NIM compression when CBE rate-cutting cycle accelerates.',
    ],
    risksAr: [
      'تركّز التوظيفات في أدوات الدين الحكومي.',
      'احتمال تقلص هوامش الفائدة تدريجياً مع تسارع دورة خفض الفائدة بالبنك المركزي.',
    ],
    fxProfileEn: 'Neutral / Balanced — strong foreign-currency liquidity and immediate repricing power.',
    fxProfileAr: 'محايد / متوازن — سيولة قوية بالعملات الأجنبية ومرونة تسعيرية فورية.',
  },
  TMGH: {
    ticker: 'TMGH',
    founded: 1974,
    hqEn: 'Dokki, Giza, Egypt',
    hqAr: 'الدقي، الجيزة، مصر',
    ceoEn: 'Hisham Talaat Moustafa',
    ceoAr: 'هشام طلعت مصطفى',
    website: 'www.talaatmoustafa.com',
    irEmail: 'ir@tmg.com.eg',
    overviewEn:
      'Egypt’s premier integrated community real estate developer and hospitality owner, behind flagship cities Madinaty, Al Rehab, Noor, SouthMED, and regional expansion projects such as Banan in Saudi Arabia.',
    overviewAr:
      'أكبر مطور للمجتمعات العمرانية المتكاملة والفنادق الفاخرة في مصر، والمطور لمشروعات مدينتي والرحاب ونور وساوث ميد والتوسع الإقليمي في مشروع بنان بالسعودية.',
    segmentsEn: [
      'Integrated Residential Cities (Madinaty, Noor, SouthMED)',
      'Luxury Hospitality & Four Seasons Portfolio',
      'Regional Expansion (Banan Riyadh)',
      'Recurring Commercial & Mall Leasing',
    ],
    segmentsAr: [
      'المدن السكنية المتكاملة (مدينتي، نور، ساوث ميد)',
      'محفظة الفنادق الفاخرة (فورسيزونز وغيرها)',
      'التوسع الإقليمي (بنان الرياض)',
      'الإيرادات المتكررة من المولات والمراكز التجارية',
    ],
    highlightsEn: [
      'Massive multi-year sales backlog providing high revenue visibility.',
      'Growing USD-denominated recurring hospitality income and Gulf presales.',
      'Large low-cost land bank across East Cairo, North Coast, and Saudi Arabia.',
    ],
    highlightsAr: [
      'مخزون مبيعات تعاقدية ضخم يضمن وضوح الإيرادات لعدة سنوات قادمة.',
      'نمو الإيرادات الدولارية المتكررة من قطاع الفنادق والمبيعات الإقليمية.',
      'محفظة أراضٍ واسعة ومميزة في شرق القاهرة والساحل الشمالي والسعودية.',
    ],
    risksEn: [
      'Construction cost inflation relative to long installment payment plans.',
      'Sensitivity of mortgage/installment demand to prolonged high interest rates.',
    ],
    risksAr: [
      'تضخم تكاليف التشييد مقارنة بخطط السداد طويلة الأجل.',
      'حساسية الطلب العقاري لاستمرار ارتفاع أسعار الفائدة لفترات طويلة.',
    ],
    fxProfileEn: 'Strong Hedge — USD hospitality revenue and GCC presales cushion EGP moves.',
    fxProfileAr: 'تحوط قوي — إيرادات الفنادق الدولارية والمبيعات الخليجية تحمي التدفقات.',
  },
  ETEL: {
    ticker: 'ETEL',
    founded: 1854,
    hqEn: 'Smart Village, Giza, Egypt',
    hqAr: 'القرية الذكية، الجيزة، مصر',
    ceoEn: 'Mohamed Nasr',
    ceoAr: 'محمد نصر',
    website: 'ir.te.eg',
    irEmail: 'investor.relations@te.eg',
    overviewEn:
      'Egypt’s incumbent integrated telecom operator controlling the national fixed-line broadband backbone, submarine cable transit infrastructure, mobile brand WE, and a 45% equity stake in Vodafone Egypt.',
    overviewAr:
      'المشغل الوطني المتكامل للاتصالات في مصر، ويمتلك البنية التحتية للإنترنت الثابت والكابلات البحرية الدولية وشبكة المحمول WE، إلى جانب حصة 45% في فودافون مصر.',
    segmentsEn: [
      'Fixed Broadband & Retail Voice (WE)',
      'Wholesale, International Cables & Data Centers',
      'Mobile Services',
      '45% Investment Income from Vodafone Egypt',
    ],
    segmentsAr: [
      'الإنترنت الثابت والاتصالات المنزلية (WE)',
      'خدمات الجملة والكابلات البحرية الدولية ومراكز البيانات',
      'خدمات الهاتف المحمول',
      'حصة 45% من أرباح فودافون مصر',
    ],
    highlightsEn: [
      'Hard-currency wholesale revenue from international subsea cables crossing Egypt.',
      'Near-monopoly position in fixed broadband infrastructure.',
      'Valuable recurring cash dividends from Vodafone Egypt stake.',
    ],
    highlightsAr: [
      'إيرادات بالعملة الأجنبية من الكابلات البحرية الدولية العابرة لمصر.',
      'هيمنة شبه كاملة على البنية التحتية للإنترنت الأرضي.',
      'تدفقات أرباح وتوزيعات مجزية من الحصة في فودافون مصر.',
    ],
    risksEn: [
      'Elevated capital expenditure (capex) and foreign-currency debt service.',
      'Regulatory lag in adjusting retail telecom tariffs for inflation.',
    ],
    risksAr: [
      'ارتفاع الإنفاق الرأسمالي وأعباء الديون المقومة بالعملة الأجنبية.',
      'تأخر التعديلات التنظيمية لأسعار خدمات التجزئة مقارنة بالتضخم.',
    ],
    fxProfileEn: 'Mixed — USD cable/wholesale inflows offset by FX-denominated capex & debt.',
    fxProfileAr: 'مختلط — إيرادات الكابلات الدولارية تقابلها التزامات ونفقات رأسمالية بالعملة الصعبة.',
  },
  FWRY: {
    ticker: 'FWRY',
    founded: 2008,
    hqEn: 'Smart Village, Giza, Egypt',
    hqAr: 'القرية الذكية، الجيزة، مصر',
    ceoEn: 'Ashraf Sabry',
    ceoAr: 'أشرف صبري',
    website: 'www.fawry.com',
    irEmail: 'ir@fawry.com',
    overviewEn:
      'Egypt’s leading digital payments and fintech platform operating over 350,000 POS terminals, myFawry consumer super-app, enterprise acceptance, and rapidly scaling SME/microfinance lending.',
    overviewAr:
      'المنصة الرائدة للمدفوعات الإلكترونية والتكنولوجيا المالية في مصر عبر أكثر من 350 ألف نقطة بيع وتطبيق myFawry وحلول التجار والتمويل متناهي الصغر والشركات الصغيرة.',
    segmentsEn: [
      'Alternative Digital Payments (ADP)',
      'Banking Services & POS Acceptance',
      'Financial Services (Microfinance, BNPL, Insurance)',
      'Supply Chain & Enterprise Software',
    ],
    segmentsAr: [
      'المدفوعات الرقمية البديلة (ADP)',
      'الخدمات المصرفية ونقاط البيع للتجار',
      'الخدمات المالية (التمويل متناهي الصغر والتأمين)',
      'حلول سلاسل الإمداد وبرمجيات الشركات',
    ],
    highlightsEn: [
      'High-margin shift from legacy bill-pay into banking services and digital lending.',
      'Strong operating leverage and asset-light cash generation.',
      'Deep nationwide merchant network creating a durable distribution moat.',
    ],
    highlightsAr: [
      'تحول متسارع نحو الخدمات المصرفية والتمويل ذات الهوامش المرتفعة.',
      'رافعة تشغيلية قوية وتدفقات نقدية متنامية.',
      'شبكة تجار واسعة تغطي جميع المحافظات وتشكل ميزة تنافسية صعبة التكرار.',
    ],
    risksEn: [
      'Premium valuation multiples sensitive to discount rate increases.',
      'Credit quality risk as microfinance and consumer loan book expands.',
    ],
    risksAr: [
      'مضاعفات تقييم مرتفعة حساسة لارتفاع معدلات الخصم.',
      'مخاطر جودة الائتمان مع توسع محفظة التمويل متناهي الصغر.',
    ],
    fxProfileEn: 'Neutral — inflation passes through nominal EGP transaction values.',
    fxProfileAr: 'محايد — ينعكس التضخم تلقائياً على قيمة المعاملات الاسمية بالجنيه.',
  },
  EFIH: {
    ticker: 'EFIH',
    founded: 2005,
    hqEn: 'Smart Village, Giza, Egypt',
    hqAr: 'القرية الذكية، الجيزة، مصر',
    ceoEn: 'Ibrahim Sarhan',
    ceoAr: 'إبراهيم سرحان',
    website: 'www.efinanceinvestment.com',
    irEmail: 'ir@efinance.com.eg',
    overviewEn:
      'Egypt’s sovereign digital infrastructure operator managing the government’s financial payment network (taxes, customs, pensions), cloud hosting, digital tourism ticketing, and agri-fintech platforms.',
    overviewAr:
      'المشغل الرئيسي للبنية التحتية الرقمية للمدفوعات الحكومية في مصر (الضرائب والجمارك والمعاشات)، إلى جانب الحوسبة السحابية وتذاكر السياحة الرقمية ومنصات التكنولوجيا المالية.',
    segmentsEn: [
      'e-finance Digital Operations (Government Payment Network)',
      'Cloud Hosting & Sovereign Data Centers',
      'eKhales, eAswaaq & Digital Tourism Ticketing',
      'eCards & Smart Card Issuance',
    ],
    segmentsAr: [
      'عمليات إي فاينانس الرقمية (شبكة المدفوعات الحكومية)',
      'الحوسبة السحابية ومراكز البيانات',
      'إي خالص وإي أسواق وتذاكر المواقع السياحية',
      'إصدار البطاقات الذكية (eCards)',
    ],
    highlightsEn: [
      'Exclusive sovereign digital payment rail with high EBITDA margins (~45%+).',
      'Virtually debt-free balance sheet with strong net cash position.',
      'Rapidly expanding USD-linked digital tourism ticketing revenue.',
    ],
    highlightsAr: [
      'بوابة حصرية للمدفوعات الحكومية الرقمية بهوامش أرباح تشغيلية مرتفعة.',
      'ميزانية شبه خالية من الديون مع مركز نقدي قوي.',
      'نمو سريع في إيرادات حجز وتذاكر المواقع السياحية المرتبطة بالعملة الأجنبية.',
    ],
    risksEn: [
      'High revenue reliance on government digitalization contracts.',
      'Hardware/cloud infrastructure import costs exposed to FX swings.',
    ],
    risksAr: [
      'اعتماد كبير على عقود ومشروعات التحول الرقمي الحكومي.',
      'تأثر تكاليف استيراد الخوادم والبنية السحابية بسعر الصرف.',
    ],
    fxProfileEn: 'Neutral / Positive Tilt — debt-free with growing USD tourism ticketing fees.',
    fxProfileAr: 'محايد يميل للإيجابية — خالية من الديون مع نمو رسوم السياحة الرقمية.',
  },
  ABUK: {
    ticker: 'ABUK',
    founded: 1976,
    hqEn: 'Alexandria, Egypt',
    hqAr: 'الإسكندرية، مصر',
    ceoEn: 'Hany Dahi (Chairman & MD)',
    ceoAr: 'الإدارة التنفيذية لأبوقير للأسمدة',
    website: 'www.abuqir.com',
    irEmail: 'ir@abuqir.com',
    overviewEn:
      'One of Egypt and MENA’s largest nitrogen fertilizer producers, operating three integrated ammonia and urea/ammonium nitrate plants near Alexandria with substantial hard-currency export sales.',
    overviewAr:
      'واحدة من أكبر منتجي الأسمدة النيتروجينية في مصر والشرق الأوسط، وتدير ثلاثة مصانع متكاملة للأمونيا واليوريا ونترات النشادر بالإسكندرية مع حصة تصدير قوية بالعملة الصعبة.',
    segmentsEn: [
      'Granular & Prilled Urea Exports',
      'Ammonium Nitrate (Local & Export)',
      'Liquid & Anhydrous Ammonia',
      'Green Hydrogen & Decarbonization Initiatives',
    ],
    segmentsAr: [
      'تصدير اليوريا المحببة والعادية',
      'نترات النشادر (السوق المحلي والتصدير)',
      'الأمونيا السائلة واللامائية',
      'مبادرات الهيدروجين الأخضر وخفض الانبعاثات',
    ],
    highlightsEn: [
      'Direct USD export cash flows providing a textbook hedge against EGP weakness.',
      'Debt-light balance sheet with strong net cash and consistently high dividend yields.',
      'Long-term coastal export logistics advantage via Alexandria port.',
    ],
    highlightsAr: [
      'تدفقات تصديرية دولارية مباشرة تشكل تحوطاً قوياً ضد تراجع الجنيه.',
      'ميزانية شبه خالية من الديون وتوزيعات أرباح نقدية سخية تاريخياً.',
      'ميزة لوجستية للتصدير عبر موانئ الإسكندرية.',
    ],
    risksEn: [
      'Volatility in global urea prices and domestic natural gas feedstock supply.',
      'Mandated local subsidized quota obligations.',
    ],
    risksAr: [
      'تذبذب أسعار اليوريا العالمية وانتظام إمدادات الغاز الطبيعي للمصانع.',
      'الالتزامات المقررة لتوريد حصة مدعومة للسوق المحلي.',
    ],
    fxProfileEn: 'Strong Hedge — export revenues priced in USD with low debt.',
    fxProfileAr: 'تحوط قوي — إيرادات تصديرية مقومة بالدولار مع مديونية منخفضة جداً.',
  },
  ADIB: {
    ticker: 'ADIB',
    founded: 1980,
    hqEn: 'Garden City, Cairo, Egypt',
    hqAr: 'جاردن سيتي، القاهرة، مصر',
    ceoEn: 'Mohamed Ali',
    ceoAr: 'محمد علي',
    website: 'www.adib.eg',
    irEmail: 'ir@adib.eg',
    overviewEn:
      'Egypt’s fastest-growing Sharia-compliant commercial bank, backed by Abu Dhabi Islamic Bank UAE, delivering standout ROE above 35% through corporate Murabaha financing, retail banking, and consumer finance.',
    overviewAr:
      'أسرع البنوك الإسلامية نمواً في مصر بدعم من مصرف أبوظبي الإسلامي الإماراتي، ويحقق عائداً متميزاً على حقوق الملكية يتجاوز 35% عبر تمويلات الشركات والمرابحة والتجزئة المصرفية.',
    segmentsEn: [
      'Sharia-Compliant Corporate & SME Financing',
      'Retail Islamic Banking & Covered Cards',
      'Treasury & Sukuk / Sovereign Placements',
      'ADIB Capital & Consumer Finance Subsidiaries',
    ],
    segmentsAr: [
      'تمويل الشركات والمشروعات المتوافق مع الشريعة',
      'التجزئة المصرفية الإسلامية والبطاقات المغطاة',
      'الخزانة والصكوك وأدوات الدين السيادي',
      'شركات التمويل الاستهلاكي والتأجير التمويلي التابعة',
    ],
    highlightsEn: [
      'Trades at one of the lowest P/E multiples in the EGX banking sector (~4.8x).',
      'Rapid loan and deposit market-share gains with strong parent backing.',
      'High return on equity driven by wide Sharia financing margins.',
    ],
    highlightsAr: [
      'يتداول عند أحد أقل مكررات الربحية في قطاع البنوك بالبورصة المصرية (~4.8x).',
      'نمو متسارع في الحصة السوقية للودائع والتمويلات بدعم المساهم الرئيسي.',
      'عائد مرتفع على حقوق الملكية مدفوع باتساع هوامش التمويل.',
    ],
    risksEn: [
      'Capital raise dilution needs to support rapid balance-sheet growth.',
      'Rate-cut sensitivity on short-term treasury yields.',
    ],
    risksAr: [
      'الحاجة الدورية لزيادات رأس المال لدعم النمو السريع في الأصول.',
      'تأثر عوائد أذون الخزانة عند بدء دورة خفض الفائدة.',
    ],
    fxProfileEn: 'Neutral — benefits from high domestic NIM and regional Gulf backing.',
    fxProfileAr: 'محايد — مستفيد من هوامش الفائدة المحلية والدعم الخليجي.',
  },
  HRHO: {
    ticker: 'HRHO',
    founded: 1984,
    hqEn: 'Smart Village, Giza, Egypt',
    hqAr: 'القرية الذكية، الجيزة، مصر',
    ceoEn: 'Karim Awad',
    ceoAr: 'كريم عوض',
    website: 'www.efghldg.com',
    irEmail: 'ir@efghldg.com',
    overviewEn:
      'MENA’s leading financial institution spanning three integrated verticals: EFG Hermes (investment banking, brokerage, asset management across MENA & frontier markets), EFG Finance (Valu BNPL, Tanmeyah microfinance, leasing), and BANK NXT (commercial banking).',
    overviewAr:
      'المؤسسة المالية الرائدة في الشرق الأوسط وشمال إفريقيا عبر ثلاث منصات رئيسية: إي إف جي هيرميس لبنك الاستثمار والسمسرة وإدارة الأصول، وإي إف جي فاينانس (فاليو وتنمية)، وبنك نكست التجاري.',
    segmentsEn: [
      'EFG Hermes (Investment Banking, Brokerage & Research)',
      'EFG Finance (Valu BNPL, Tanmeyah, Leasing & Factoring)',
      'BANK NXT (Commercial Banking)',
      'Asset Management & Private Equity',
    ],
    segmentsAr: [
      'إي إف جي هيرميس (بنك الاستثمار والسمسرة والأبحاث)',
      'إي إف جي فاينانس (فاليو للتقسيط، تنمية، التأجير التمويلي)',
      'بنك نكست (الخدمات المصرفية التجارية)',
      'إدارة الأصول والاستثمار المباشر',
    ],
    highlightsEn: [
      'Strong GCC investment banking & brokerage fees earned in USD/pegged currencies.',
      'Rapid value unlock potential from Valu (Egypt’s leading BNPL fintech) and BANK NXT.',
      'Diversified earnings mix across investment banking, NBFI, and commercial banking.',
    ],
    highlightsAr: [
      'إيرادات قوية بالعملة الأجنبية من نشاط بنوك الاستثمار والسمسرة في الخليج.',
      'إمكانية تعظيم القيمة من منصة فاليو (Valu) ونمو أرباح بنك نكست.',
      'تنوع قوي في مصادر الدخل بين بنك الاستثمار والتمويل غير المصرفي والبنوك التجارية.',
    ],
    risksEn: [
      'Cyclicality of regional IPO and M&A advisory fee pools.',
      'Funding cost sensitivity across NBFI lending subsidiaries.',
    ],
    risksAr: [
      'دورية إيرادات الطروحات والاستشارات المالية الإقليمية.',
      'حساسية تكلفة التمويل لشركات التمويل غير المصرفي التابعة.',
    ],
    fxProfileEn: 'Partial Hedge — GCC brokerage & advisory fees generate meaningful hard currency.',
    fxProfileAr: 'تحوط جزئي — رسوم السمسرة والاستشارات في الخليج توفر تدفقات بالعملة الأجنبية.',
  },
  ORAS: {
    ticker: 'ORAS',
    founded: 1950,
    hqEn: 'Nile City Towers, Cairo / Dubai (DIFC)',
    hqAr: 'أبراج نايل سيتي، القاهرة / دبي',
    ceoEn: 'Osama Bishai',
    ceoAr: 'أسامة بشاي',
    website: 'www.orascom.com',
    irEmail: 'ir@orascom.com',
    overviewEn:
      'Global engineering and construction contractor dual-listed on Nasdaq Dubai and EGX, executing mega-infrastructure, transportation, water, data center, and industrial EPC projects across Egypt, MENA, and the United States (Weitz & Contrack Watts), plus a 50% stake in BESIX.',
    overviewAr:
      'شركة مقاولات وهندسة عالمية مزدوجة الإدراج في ناسداك دبي والبورصة المصرية، تنفذ مشروعات البنية التحتية والنقل والمياه ومراكز البيانات في مصر والشرق الأوسط وأمريكا، بالإضافة إلى حصة 50% في مجموعة BESIX.',
    segmentsEn: [
      'Egypt & MENA Infrastructure / Transport EPC',
      'US Commercial & Data Center Construction (Weitz / Contrack Watts)',
      '50% Equity Stake in BESIX Group (Europe & Gulf)',
      'Building Materials, Equipment & Renewable Concessions',
    ],
    segmentsAr: [
      'مقاولات البنية التحتية والنقل في مصر والشرق الأوسط',
      'التشييد ومراكز البيانات في الولايات المتحدة (Weitz)',
      'حصة 50% في مجموعة BESIX العالمية',
      'مواد البناء والمعدات وامتيازات الطاقة المتجددة',
    ],
    highlightsEn: [
      'USD-denominated consolidated reporting and USD dividend payouts.',
      'Multi-billion-dollar backlog anchored by US data centers and MENA renewable/transport projects.',
      'Net cash balance sheet with low financial leverage.',
    ],
    highlightsAr: [
      'تقارير مالية وتوزيعات أرباح مقومة بالدولار الأمريكي.',
      'حجم أعمال متعاقد عليه بمليارات الدولارات يشمل مراكز البيانات الأمريكية ومشروعات النقل.',
      'مركز نقدي صافي قوي ورفع مالي منخفض.',
    ],
    risksEn: [
      'Execution and margin pressure on fixed-price construction contracts.',
      'Working capital collection timing on sovereign infrastructure receivables.',
    ],
    risksAr: [
      'مخاطر التنفيذ وهوامش الربح في عقود المقاولات ذات السعر الثابت.',
      'توقيت تحصيل مستحقات مشروعات البنية التحتية الحكومية.',
    ],
    fxProfileEn: 'Strong Hedge — USD reporting, US operations, and USD-denominated dividends.',
    fxProfileAr: 'تحوط دولاري قوي — تقارير وتوزيعات بالدولار وعمليات كبرى في السوق الأمريكي.',
  },
  MFPC: {
    ticker: 'MFPC',
    founded: 1998,
    hqEn: 'Damietta Free Zone, Egypt',
    hqAr: 'المنطقة الحرة بدمياط، مصر',
    ceoEn: 'Ahmed Mahmoud El-Sayed',
    ceoAr: 'الإدارة التنفيذية لمصر لإنتاج الأسمدة (موبكو)',
    website: 'www.mopco-eg.com',
    irEmail: 'ir@mopco-eg.com',
    overviewEn:
      'Major Egyptian nitrogen fertilizer manufacturer operating three modern ammonia/urea lines in the Damietta Free Zone with direct Mediterranean port access and high export orientation.',
    overviewAr:
      'من كبرى شركات إنتاج الأسمدة النيتروجينية في مصر، وتدير ثلاثة خطوط إنتاج حديثة للأمونيا واليوريا بالمنطقة الحرة في دمياط مع نفاذ مباشر لميناء دمياط ونسبة تصدير عالية.',
    segmentsEn: [
      'Export-Grade Granular Urea',
      'Merchant Ammonia Sales',
      'Domestic Agricultural Quota Supply',
      'Carbon Capture & Green Ammonia Expansion',
    ],
    segmentsAr: [
      'اليوريا المحببة للتصدير',
      'مبيعات الأمونيا التجارية',
      'توريد الحصة المحلية للقطاع الزراعي',
      'مشروعات احتجاز الكربون والأمونيا الخضراء',
    ],
    highlightsEn: [
      'High EBITDA and net margins backed by efficient modern urea lines.',
      'Direct USD export earnings and attractive dividend distribution profile.',
      'Strong balance sheet with minimal debt.',
    ],
    highlightsAr: [
      'هوامش ربح تشغيلية وصافية مرتفعة بفضل كفاءة خطوط الإنتاج الحديثة.',
      'إيرادات تصديرية مباشرة بالدولار وتوزيعات أرباح مجزية.',
      'ميزانية قوية مع مستويات دين محدودة جداً.',
    ],
    risksEn: [
      'Dependence on continuous domestic natural gas supply.',
      'Cyclical swings in global Black Sea / MENA urea benchmark prices.',
    ],
    risksAr: [
      'الاعتماد على استمرارية إمدادات الغاز الطبيعي المحلي.',
      'تقلبات أسعار اليوريا العالمية في الأسواق الدولية.',
    ],
    fxProfileEn: 'Strong Hedge — high share of USD urea exports out of Damietta.',
    fxProfileAr: 'تحوط دولاري قوي — نسبة كبيرة من المبيعات صادرات يوريا بالدولار.',
  },
  EFID: {
    ticker: 'EFID',
    founded: 1996,
    hqEn: 'Sheikh Zayed, Giza, Egypt',
    hqAr: 'الشيخ زايد، الجيزة، مصر',
    ceoEn: 'Hani Berzi',
    ceoAr: 'هاني برزي',
    website: 'ir.edita.com.eg',
    irEmail: 'ir@edita.com.eg',
    overviewEn:
      'Egypt’s market leader in packaged snack foods with iconic household brands (Molto, Todo, HoHo’s, Twinkies, Bake Rolz, Oniro, Freska) and expanding regional production in Morocco and Iraq.',
    overviewAr:
      'الشركة الرائدة في سوق الأغذية الخفيفة المعبأة في مصر بعلامات تجارية شهيرة (مولتو، تودو، هوهوز، توينكيز، بيك رولز، أونيرو، فريسكا) مع توسع إقليمي في المغرب والعراق.',
    segmentsEn: [
      'Packaged Cakes & Croissants (Molto / Todo)',
      'Rusks, Wafers & Biscuits (Bake Rolz / Freska)',
      'Frozen Bakery & Candy',
      'Regional Exports & Morocco Factory Operations',
    ],
    segmentsAr: [
      'الكيك والكرواسون المعبأ (مولتو / تودو)',
      'المقرمشات والويفر والبسكويت (بيك رولز / فريسكا)',
      'المخبوزات المجمدة والحلويات',
      'التصدير الإقليمي وعمليات مصنع المغرب',
    ],
    highlightsEn: [
      'Proven pricing power through pack-size engineering and tiered SKUs.',
      'Dominant local market share across core snacking categories (>50% in cakes/croissants).',
      'Growing export contribution (~10%+) and regional factory diversification.',
    ],
    highlightsAr: [
      'قدرة تسعيرية مثبتة عبر تنويع الأحجام والفئات السعرية.',
      'حصة سوقية مهيمنة في الفئات الرئيسية للأغذية الخفيفة.',
      'نمو الصادرات وتنويع القاعدة الإنتاجية الإقليمية.',
    ],
    risksEn: [
      'Imported raw material costs (cocoa, palm oil, flour, packaging) tied to USD.',
      'Consumer purchasing-power elasticity during high inflation spikes.',
    ],
    risksAr: [
      'ارتباط تكاليف بعض المدخلات (الكاكاو والزيوت والتغليف) بالدولار.',
      'تأثر القوة الشرائية للمستهلك خلال موجات التضخم المرتفعة.',
    ],
    fxProfileEn: 'Neutral / Pricing-Power Shield — fast repricing offsets imported input costs.',
    fxProfileAr: 'محايد بمرونة تسعيرية — سرعة تعديل الأسعار تعوض كلفة المدخلات المستوردة.',
  },
  CCAP: {
    ticker: 'CCAP',
    founded: 2004,
    hqEn: 'Garden City, Cairo, Egypt',
    hqAr: 'جاردن سيتي، القاهرة، مصر',
    ceoEn: 'Ahmed Heikal',
    ceoAr: 'أحمد هيكل',
    website: 'www.qalaaholdings.com',
    irEmail: 'ir@qalaaholdings.com',
    overviewEn:
      'Egyptian investment holding company anchored by its flagship Egyptian Refining Company (ERC) hydrocracking refinery, alongside TAQA Arabia (energy distribution), ASEC Holding (cement), and Dina Farms (agrifoods).',
    overviewAr:
      'شركة استثمارات مالية قابضة تتركز أصولها في الشركة المصرية للتكرير (ERC)، إلى جانب طاقة عربية لتوزيع الطاقة، وأسيك للأسمنت، ومزارع دينا للأغذية.',
    segmentsEn: [
      'Energy Refining — Egyptian Refining Company (ERC)',
      'Energy Distribution & Renewables (TAQA Arabia)',
      'Cement & Mining (ASEC Holding / ASCOM)',
      'Agrifoods & Packaging (Dina Farms / National Printing)',
    ],
    segmentsAr: [
      'تكرير البترول — الشركة المصرية للتكرير (ERC)',
      'توزيع الطاقة والطاقة المتجددة (طاقة عربية)',
      'الأسمنت والتعدين (أسيك / أسكوم)',
      'الأغذية الزراعية والتغليف (مزارع دينا)',
    ],
    highlightsEn: [
      'ERC generates USD-linked refining margins and strong operating cash flows.',
      'Active holding-level debt restructuring and deleveraging progress.',
      'High retail trading liquidity and turnaround beta on the EGX.',
    ],
    highlightsAr: [
      'المصرية للتكرير تحقق هوامش تكرير وتدفقات تشغيلية مرتبطة بالدولار.',
      'تقدم ملحوظ في إعادة هيكلة الديون وخفض الرفع المالي على مستوى القابضة.',
      'سيولة تداول مرتفعة جداً واهتمام واسع من المستثمرين الأفراد.',
    ],
    risksEn: [
      'Elevated consolidated leverage and sensitivity to global refining crack spreads.',
      'Complex holding-company structure with minority interests.',
    ],
    risksAr: [
      'ارتفاع الرفع المالي المجمع وحساسية هوامش التكرير العالمية.',
      'تعقيد الهيكل المالي للشركة القابضة وحقوق الأقلية.',
    ],
    fxProfileEn: 'High Beta / Mixed — ERC earns USD refining margins, offset by USD debt service.',
    fxProfileAr: 'مرتفع التذبذب — إيرادات ERC دولارية تقابلها التزامات دين بالعملة الأجنبية.',
  },
  PHDC: {
    ticker: 'PHDC',
    founded: 1997,
    hqEn: 'Smart Village, Giza, Egypt',
    hqAr: 'القرية الذكية، الجيزة، مصر',
    ceoEn: 'Yasseen Mansour (Executive Chairman)',
    ceoAr: 'ياسين منصور (رئيس مجلس الإدارة التنفيذي)',
    website: 'www.palmhillsdevelopments.com',
    irEmail: 'ir@phdint.com',
    overviewEn:
      'Leading Egyptian real estate developer with a balanced land bank across West Cairo (Badya, Palm Hills October), East Cairo (Palm Hills New Cairo), and the North Coast (Hacienda Bay, Hacienda White, Hacienda Waters).',
    overviewAr:
      'من كبرى شركات التطوير العقاري في مصر بمحفظة أراضٍ متوازنة في غرب القاهرة (باديا وبالم هيلز أكتوبر) وشرق القاهرة (بالم هيلز القاهرة الجديدة) والساحل الشمالي (هاسيندا باي ووايت ووترز).',
    segmentsEn: [
      'West Cairo Integrated Developments (Badya)',
      'East Cairo Residential Communities',
      'North Coast Luxury Coastal Resorts (Hacienda)',
      'Commercial Clubs, Schools & Recurring Income',
    ],
    segmentsAr: [
      'مشروعات غرب القاهرة المتكاملة (باديا)',
      'المجتمعات السكنية بشرق القاهرة',
      'المنتجعات الفاخرة بالساحل الشمالي (هاسيندا)',
      'الأندية والمدارس والإيرادات التجارية المتكررة',
    ],
    highlightsEn: [
      'Record presales momentum led by North Coast Hacienda launches and Badya.',
      'Strong brand equity in luxury coastal and suburban real estate.',
      'Securitization program supporting working capital and delivery speed.',
    ],
    highlightsAr: [
      'زخم قياسي في المبيعات التعاقدية بقيادة مشروعات هاسيندا بالساحل وباديا.',
      'علامة تجارية رائدة في العقار الساحلي الفاخر والمدن الجديدة.',
      'برامج توريق نشطة تدعم السيولة وسرعة التسليمات.',
    ],
    risksEn: [
      'Higher debt-to-equity ratio (~0.9x) increases interest expense under high CBE rates.',
      'Construction cost inflation pressure on legacy sold units.',
    ],
    risksAr: [
      'ارتفاع نسبة الدين لحقوق الملكية (~0.9x) يزيد أعباء الفوائد في بيئة الفائدة المرتفعة.',
      'ضغوط تضخم تكاليف البناء على الوحدات المباعة سابقاً.',
    ],
    fxProfileEn: 'Neutral / Real Asset Hedge — real estate prices re-rate with inflation, tempered by EGP debt.',
    fxProfileAr: 'تحوط أصول حقيقية — أسعار العقار تواكب التضخم مع مراعاة تكلفة التمويل.',
  },
}

export function getDetailedProfile(ticker: string): DetailedCompanyProfile | undefined {
  return COMPANY_PROFILES[ticker.toUpperCase()]
}
