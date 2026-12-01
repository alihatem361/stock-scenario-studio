export interface BlogCategory {
  key: string
  label: string
  labelAr: string
}

export interface BlogPost {
  slug: string
  title: string
  titleAr: string
  excerpt: string
  excerptAr: string
  body: string[]
  bodyAr: string[]
  category: string
  author: string
  authorAr: string
  date: string
  readMinutes: number
  sample?: boolean
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    "key": "all",
    "label": "All articles",
    "labelAr": "كل المقالات"
  },
  {
    "key": "markets",
    "label": "Global markets",
    "labelAr": "الأسواق العالمية"
  },
  {
    "key": "ai",
    "label": "AI research",
    "labelAr": "أبحاث الذكاء الاصطناعي"
  },
  {
    "key": "technical",
    "label": "Technical analysis",
    "labelAr": "التحليل الفني"
  },
  {
    "key": "strategy",
    "label": "Strategy & portfolio",
    "labelAr": "الاستراتيجية والمحفظة"
  }
]

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "how-to-read-egx-disclosures",
    "title": "How to read EGX company disclosures without getting lost in the details",
    "titleAr": "كيف تقرأ إفصاحات الشركات في البورصة المصرية دون أن تضيع في التفاصيل",
    "excerpt": "Three simple steps that turn any official disclosure into a clear idea: what happened, what it does to the numbers, and what to watch next.",
    "excerptAr": "ثلاث خطوات بسيطة لتحويل أي إفصاح رسمي إلى فكرة واضحة: ما الذي حدث، وما أثره على الأرقام، وما الذي يستحق المتابعة.",
    "body": [
      "A disclosure is the official way a listed company tells you what is happening inside it. It may be financial results, a dividend decision, a capital increase, a change in ownership or a general assembly. The language is formal and short, and investors often read it in a hurry and leave with an inaccurate impression.",
      "The first step is to separate the fact from the interpretation. The fact is what the company said in so many words: results announced, a board decision, a contract signed. The interpretation is what we or commentators add: is this good news, will the stock rise? Write the fact in one sentence with no adjectives. If you cannot, you have not understood the disclosure yet.",
      "The second step is to tie the fact to numbers. For results, compare revenue and net income with the same period last year, not just the previous quarter, because some sectors are seasonal. For dividends, work out the yield on the current share price. For a capital increase, look at its effect on the share count and on your stake. A single number means nothing without a comparison.",
      "The third step is to decide what deserves follow-up. Some disclosures close their own story. Others open a new one: will next quarter confirm the trend, will the company deliver what it announced? Write down one follow-up question after every important disclosure and come back to it at the next one.",
      "Mind the timing and the context too. A disclosure released during the session has a different effect from one released after the close. Strong profits at a cheaply valued stock read differently from the same news at a stock that is already richly valued. So do not judge a disclosure apart from the P/E and the estimated fair value.",
      "A common mistake is to rely on the headline from a website or a chat group. Headlines lean toward exaggeration, while the original disclosure is calmer and more precise. Read the original text first and the commentary after it, not the other way round.",
      "A practical example of the method: when a bank announces strong results, write the fact first in one neutral sentence, then open the company page and compare revenue and net income with last year, then ask how valuation ratios such as the P/E stand next to the sector average. This turns a passing headline into weighed data. And if you find the disclosure does not answer your question, that is information in itself: you may need to wait for the next one or read the full financial statements.",
      "Finally, keep a simple log of what you read: the date of the disclosure, the fact in one sentence, the most important number and the follow-up question. After a few weeks you will have a personal archive that shows the patterns of the companies you follow and teaches you which disclosures really moved results and which were noise. This small habit separates a casual reader from a steady follower.",
      "In Stockscene every disclosure is shown on three levels: the fact, the analysis, then the interpretation, so you always know where documented content ends and judgement begins. This reading is descriptive and educational, not a call to buy or sell."
    ],
    "bodyAr": [
      "الإفصاح هو الطريقة الرسمية التي تخبرك بها الشركة المقيدة في البورصة بما يحدث داخلها. قد يكون نتائج مالية، أو قرار توزيع أرباح، أو زيادة رأس مال، أو تغيراً في الملكية، أو اجتماعاً للجمعية العامة. والمشكلة أن لغة الإفصاحات رسمية ومختصرة، وكثيراً ما يقرأها المستثمر بعين مستعجلة فيخرج بانطباع غير دقيق.",
      "الخطوة الأولى هي فصل الواقعة عن التفسير. الواقعة هي ما قالته الشركة بالنص: إعلان نتائج، أو قرار مجلس إدارة، أو توقيع عقد. أما التفسير فهو ما نضيفه نحن أو يضيفه المعلقون: هل هذا خبر جيد؟ هل سيرتفع السهم؟ اكتب لنفسك الواقعة في جملة واحدة بلا صفات، فإذا لم تستطع فأنت لم تفهم الإفصاح بعد.",
      "الخطوة الثانية هي ربط الواقعة بالأرقام. إذا كان الإفصاح عن نتائج، فقارن الإيرادات وصافي الربح بالفترة المماثلة من العام السابق وليس بالربع السابق مباشرة، لأن بعض القطاعات موسمية. وإذا كان عن توزيعات، فاحسب العائد على سعر السهم الحالي. وإذا كان عن زيادة رأس مال، فانظر إلى أثرها على عدد الأسهم وحصتك منه. الرقم المفرد لا يعني شيئاً دون مقارنة.",
      "الخطوة الثالثة هي تحديد ما يستحق المتابعة. بعض الإفصاحات تُغلق قصتها فور صدورها، وبعضها يفتح قصة جديدة تحتاج متابعة: هل سيؤكد الربع القادم هذا الاتجاه؟ هل ستُنفذ الشركة ما أعلنته؟ دوّن سؤالاً واحداً للمتابعة بعد كل إفصاح مهم، وارجع إليه في الإفصاح التالي.",
      "انتبه كذلك إلى التوقيت والسياق. إفصاح صدر أثناء الجلسة يختلف أثره عن إفصاح صدر بعد الإغلاق. وإفصاح عن أرباح قوية في سهم رخيص التقييم يُقرأ بشكل مختلف عن الإفصاح نفسه في سهم مرتفع التقييم بالفعل. لذلك لا تحكم على الإفصاح بمعزل عن مكرر الربحية والقيمة العادلة التقديرية للسهم.",
      "ومن الأخطاء الشائعة الاكتفاء بعنوان الخبر في المواقع أو مجموعات المحادثة. العناوين تميل إلى المبالغة، والإفصاح الأصلي أهدأ وأدق. اقرأ النص الأصلي، ثم اقرأ التحليل بعده إن شئت، لا العكس.",
      "مثال عملي على الأسلوب: حين يعلن بنك نتائج قوية، اكتب الواقعة أولاً بجملة محايدة، ثم افتح صفحة الشركة وقارن الإيرادات وصافي الربح بالعام السابق، ثم اسأل كيف تقف نسب التقييم مثل مكرر الربحية بجانب متوسط القطاع. بهذه الطريقة يتحول الإفصاح من خبر عابر إلى بيانات موزونة. وإذا وجدت أن الإفصاح لا يجيب عن سؤالك، فهذا بحد ذاته معلومة: ربما تحتاج إلى الانتظار حتى الإفصاح التالي أو إلى قراءة القوائم المالية الكاملة.",
      "وأخيراً احتفظ بسجل بسيط لما قرأته: تاريخ الإفصاح، والواقعة في جملة، والرقم الأهم، وسؤال المتابعة. بعد أسابيع قليلة سيصبح لديك أرشيف شخصي يكشف لك أنماط الشركات التي تتابعها، ويعلّمك أي الإفصاحات كان لها أثر حقيقي على النتائج وأيها كان ضجيجاً. هذه العادة الصغيرة هي ما يفرق بين قارئ عابر ومتابع منتظم.",
      "في Stockscene نعرض كل إفصاح على ثلاث مستويات: الواقعة، ثم التحليل، ثم التفسير، حتى تعرف دائماً أين ينتهي الكلام الموثق وأين يبدأ الاجتهاد. هذه القراءة وصفية وتعليمية، وليست دعوة للبيع أو الشراء."
    ],
    "category": "ai",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-29",
    "readMinutes": 3
  },
  {
    "slug": "egx-session-briefing-2026-11-29",
    "title": "Pre-open briefing: liquidity, the pound and the stock in focus",
    "titleAr": "إحاطة ما قبل الافتتاح: السيولة والجنيه وسهم اليوم",
    "excerpt": "A positive open is expected for the EGX 30, the pound is stable around 48.55 per dollar, and record liquidity is heading to Elsewedy.",
    "excerptAr": "توقعات افتتاح إيجابي لمؤشر EGX 30، واستقرار الجنيه عند 48.55 للدولار، وسيولة قياسية تتجه لسهم السويدي.",
    "body": [
      "Liquidity and direction: a positive open is expected for the EGX 30, driven by continued institutional buying in banks after CIB's strong earnings, with a test of resistance near 30,800 points.",
      "Currency and rates: the pound is stable around 48.55 per dollar ahead of the new treasury bill auction. Export sectors (petrochemicals and cables) keep an attractive valuation as a direct hedge against inflation.",
      "Stock in focus: Talaat Moustafa (TMGH) is targeting returns from regional projects and Ras El-Hekma, while record liquidity is heading to Elsewedy (SWDY) alongside regional energy project expansions.",
      "Reference readings dated 2026-11-29. Descriptive, not a recommendation."
    ],
    "bodyAr": [
      "محور السيولة والاتجاه: توقعات افتتاح إيجابي لمؤشر EGX 30 مدفوعاً باستمرار الزخم الشرائي للمؤسسات في قطاع البنوك بعد أرباح CIB القوية، واختبار مستويات المقاومة عند 30,800 نقطة.",
      "محور العملة والفائدة: استقرار سعر صرف الجنيه عند 48.55 مع ترقب عطاء أذون الخزانة الجديد؛ القطاعات التصديرية (البتروكيماويات والأسلاك) تحافظ على جاذبية التقييم كتحوط مباشر ضد التضخم.",
      "سهم اليوم تحت المجهر: سهم طلعت مصطفى (TMGH) يستهدف عوائد المشروعات الإقليمية ورأس الحكمة، وسيولة قياسية تتجه لسهم السويدي (SWDY) بالتزامن مع توسعات مشروعات الطاقة الإقليمية.",
      "قراءات مرجعية بتاريخ 2026-11-29. وصفية وليست توصية."
    ],
    "category": "markets",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-29",
    "readMinutes": 2,
    "sample": true
  },
  {
    "slug": "comi-key-figures-and-fair-value",
    "title": "CIB (COMI): key figures and the fair value range",
    "titleAr": "البنك التجاري الدولي (COMI): الأرقام الرئيسية ونطاق القيمة العادلة",
    "excerpt": "P/E 7.2x against a sector 8.5x, dividend yield 6.4% and a fair value range of 92 to 96 EGP.",
    "excerptAr": "مكرر ربحية 7.2 مقابل 8.5 للقطاع، وعائد توزيعات 6.4%، ونطاق قيمة عادلة 92 إلى 96 جنيه.",
    "body": [
      "Valuation: CIB trades at a P/E of 7.2x against a sector average of 8.5x, and a P/B of 1.8x.",
      "Returns and balance sheet: dividend yield is 6.4%, ROE is 29.5% and debt to equity is 0.45x.",
      "Fair value: the range is 92 to 96 EGP with a consensus of 94 EGP.",
      "Descriptive reading of the figures above, not a recommendation."
    ],
    "bodyAr": [
      "التقييم: يتداول البنك عند مكرر ربحية 7.2 مقابل متوسط القطاع 8.5، ومكرر قيمة دفترية 1.8.",
      "العوائد والميزانية: عائد التوزيعات 6.4%، والعائد على حقوق الملكية 29.5%، والدين إلى حقوق الملكية 0.45.",
      "القيمة العادلة: النطاق من 92 إلى 96 جنيه والقيمة المرجحة 94 جنيه.",
      "قراءة وصفية للأرقام أعلاه وليست توصية."
    ],
    "category": "strategy",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-29",
    "readMinutes": 2,
    "sample": true
  },
  {
    "slug": "pe-ratio-explained",
    "title": "The P/E ratio: what it tells you about a stock and what it does not",
    "titleAr": "مكرر الربحية P/E: ماذا يقول عن السهم وماذا لا يقوله",
    "excerpt": "The P/E ratio is simple but often misread. Here is how to read it against the sector, with a CIB example.",
    "excerptAr": "مكرر الربحية رقم بسيط لكنه يُساء فهمه كثيراً. إليك طريقة قراءته مقارنةً بالقطاع، ومثال من بنك CIB.",
    "body": [
      "The price to earnings ratio, or P/E, is the share price divided by earnings per share. It tells you how many pounds you pay today for each pound of the company's yearly profit. At a P/E of 7.2 you pay about seven pounds and fifteen piasters for each pound of earnings.",
      "The first mistake is to treat a low P/E as always cheap and a high one as always expensive. It is never read alone. Compare it with three things: the sector average, the company's own history and its expected earnings growth. A mature bank usually trades at a lower multiple than a fast-growing technology company, which does not make one better than the other.",
      "Take an example from our data: Commercial International Bank (COMI) trades at a P/E of 7.2 against 8.5 for the banking sector. On this measure the stock sits below its sector average. That is a starting point for questions, not the end of the judgement: are the earnings sustainable, how good are the assets, what is the return on equity, which is 29.5% here?",
      "The second mistake is to ignore where earnings come from. If this year's profit is high because of a one-off item, such as an asset sale, the P/E will look misleadingly low. Look at recurring operating earnings, not only the bottom line.",
      "The third mistake is to compare multiples across different sectors or countries without adjusting. The cost of money, interest rates and expected growth differ, and so does a fair multiple. Compare like with like.",
      "Remember too that P/E rests on past or estimated earnings. When the earnings trend changes, the multiple moves fast even if the price does not. That is why it helps to pair it with other measures such as price to book, P/B, which is 1.8 for the bank in our example, and the dividend yield, which is 6.4%.",
      "How to use the multiple in practice? Start by comparing it with the sector average, as we did with the bank, then check the direction of earnings over recent years: are they growing or shrinking? A low multiple with shrinking earnings can be a trap, and a high multiple with fast-growing earnings can be justified. Then look at the source and quality of the earnings, then the debt, then the dividend yield. These four steps turn one number into a full story that can be tested.",
      "A useful habit is to note the multiple at which you reviewed a stock and come back to it after each new set of results. When earnings change, the multiple changes even if the share price does not, and a stock that looks expensive can become reasonably valued after strong results, and the reverse is also true. Awareness of this movement stops you from judging a stock by an outdated picture.",
      "In short, P/E is a tool for asking the right questions, not a ready-made answer. This reading is descriptive and educational, not a direct call to buy or sell."
    ],
    "bodyAr": [
      "مكرر الربحية، أو P/E، هو سعر السهم مقسوماً على ربحية السهم الواحدة. يخبرك كم جنيهاً تدفعه اليوم مقابل كل جنيه من أرباح الشركة السنوية. فإذا كان المكرر 7.2 فأنت تدفع نحو سبعة جنيهات وخمس عشرة قرشاً مقابل كل جنيه من الأرباح.",
      "الخطأ الأول أن نعتبر المكرر المنخفض رخصاً دائماً والمرتفع غلاءً دائماً. المكرر لا يُقرأ منفرداً، بل مقارنةً بثلاثة أشياء: متوسط القطاع، وتاريخ الشركة نفسها، ونمو أرباحها المتوقع. شركة بنكية ناضجة تتداول عادة عند مكرر أقل من شركة تكنولوجيا سريعة النمو، وهذا لا يجعل أحدهما أفضل.",
      "خذ مثالاً من البيانات المتاحة لدينا: البنك التجاري الدولي (COMI) يتداول عند مكرر ربحية 7.2 مقابل متوسط 8.5 لقطاع البنوك. هذا يعني أن السهم يتداول أدنى من متوسط قطاعه في هذا المقياس. لكن هذه نقطة بداية للأسئلة وليست نهاية الحكم: هل الأرباح مستدامة؟ وما جودة الأصول؟ وما العائد على حقوق الملكية؟ ويبلغ هنا 29.5%.",
      "الخطأ الثاني هو تجاهل مصدر الأرباح. إذا كانت أرباح العام مرتفعة بفضل بند استثنائي، كبيع أصل مثلاً، فسيبدو المكرر منخفضاً بشكل مضلل. انظر إلى الأرباح التشغيلية المتكررة، لا إلى الرقم النهائي فقط.",
      "الخطأ الثالث هو مقارنة المكررات عبر قطاعات مختلفة أو بلدان مختلفة دون تعديل. تكلفة الأموال وسعر الفائدة والنمو المتوقع تختلف، فيختلف المكرر العادل معها. قارن الشيء بما يشبهه.",
      "ولا تنس أن مكرر الربحية يعتمد على الأرباح الماضية أو التقديرية. فإذا تغيّر اتجاه الأرباح تغيّر المكرر بسرعة دون أن يتحرك السعر. لهذا يفيد الجمع بين المكرر ومقاييس أخرى مثل مكرر القيمة الدفترية P/B، وهو 1.8 للبنك في مثالنا، وعائد التوزيعات، وهو 6.4%.",
      "كيف تستخدم المكرر عملياً؟ ابدأ بمقارنته بمتوسط القطاع كما فعلنا مع البنك، ثم افحص اتجاه الأرباح خلال السنوات الأخيرة: هل تنمو أم تتراجع؟ فمكرر منخفض مع أرباح متراجعة قد يكون فخاً، ومكرر مرتفع مع أرباح تنمو بسرعة قد يكون مبرراً. بعد ذلك انظر إلى مصدر الأرباح وجودتها، ثم إلى الدين، ثم إلى عائد التوزيعات. هذه الخطوات الأربع تحوّل رقماً واحداً إلى قصة كاملة يمكن اختبارها.",
      "ومن النصائح المفيدة أن تدوّن المكرر الذي اشتريت أو راجعت عنده، وأن تعود إليه بعد كل نتائج جديدة. حين تتغير الأرباح يتغير المكرر دون أن يتغير سعر السهم، وقد يتحول سهم يبدو غالياً إلى سهم معقول التقييم بعد نتائج قوية، والعكس صحيح. الوعي بهذه الحركة يمنعك من الحكم على السهم بصورة قديمة.",
      "وللتوضيح أكثر، تخيل سهمين بمكرر ربحية متقارب لكن أحدهما ينمو أرباحه بسرعة والآخر ثابت. السوق عادة يمنح الأول مكرراً أعلى، لأن المستثمر يدفع اليوم مقابل نمو الغد. وإذا لم يتحقق هذا النمو يتراجع المكرر سريعاً. لذلك لا يكفي أن تعرف المكرر الحالي، بل عليك أن تسأل: ما الافتراض الذي يقوم عليه؟ وهل هو واقعي بالنظر إلى نتائج الشركة السابقة؟ بهذا السؤال تحمي نفسك من الحكم السطحي على الأرقام.",
      "الخلاصة أن P/E أداة لطرح الأسئلة الصحيحة وليس إجابة جاهزة. القراءة هنا وصفية وتعليمية، وليست دعوة مباشرة للبيع أو الشراء."
    ],
    "category": "strategy",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-26",
    "readMinutes": 3
  },
  {
    "slug": "fair-value-range-explained",
    "title": "The fair value range: why we show three numbers instead of one",
    "titleAr": "نطاق القيمة العادلة: لماذا نعرض ثلاثة أرقام بدل رقم واحد",
    "excerpt": "Fair value is an estimate, not a fact. We explain the minimum, consensus and maximum and how to read the gap to the price.",
    "excerptAr": "القيمة العادلة تقدير وليست حقيقة. نشرح الحد الأدنى والمرجح والأعلى وكيف تقرأ الفرق بينها وبين السعر.",
    "body": [
      "Fair value is an estimate of what a stock is worth based on the company's earnings, cash flows, expected growth and risks. Because it is an estimate, it changes when the assumptions change. So we show it as a range of three numbers: a minimum, a consensus and a maximum.",
      "The minimum reflects a cautious scenario: slower growth and higher funding costs. The maximum reflects an optimistic one. The consensus is the middle point where most estimates cluster. A narrow range suggests a clearer view of the company, and a wide one suggests more uncertainty.",
      "In the example of Commercial International Bank (COMI) the range runs from 92 to 96 pounds with a consensus of 94 pounds. The range here is fairly narrow. The gap between the current price and the consensus is a descriptive number, a margin of safety or a potential upside depending on its direction. It does not mean the price will move toward the consensus by any particular time.",
      "A common mistake is to treat fair value as a guaranteed target price. The market can stay far from fair value for a long time, and the value itself can change with new results or a change in interest rates. Fair value is a compass, not a map.",
      "Another mistake is to compare an old fair value with today's price. Always check the date of the estimate and the assumptions behind it, and revisit it whenever an important disclosure comes out.",
      "Fair value helps most when read together with the P/E, the dividend yield and the debt to equity ratio. When several indicators point the same way, the picture earns more confidence than any single one.",
      "How are these numbers built? Estimates usually rest on models that discount expected cash flows, or on comparing the company's multiples with those of similar companies, or on a mix of both. Every model needs assumptions: the growth rate, the discount rate and the persistence of margins. Changing one assumption can move the result noticeably, which is one more reason to show a range instead of a single figure, and a reminder that the apparent precision of a number may exceed its real precision.",
      "The best use of the range is to put it next to the current price and watch the direction. If the price moves inside the range, the market roughly agrees with the estimate. If it moves out above or below, ask: have the facts really changed, or is the market overreacting or turning pessimistic? Do not jump straight to a conclusion. Go back to the disclosures and the latest results. That is how fair value becomes a thinking tool rather than a forecasting tool.",
      "This material is descriptive and educational, not a recommendation to buy or sell."
    ],
    "bodyAr": [
      "القيمة العادلة هي تقدير لما يستحقه السهم بناءً على أرباح الشركة وتدفقاتها ونموها المتوقع ومخاطرها. وهي تقدير، أي أنها تتغير بتغير الافتراضات. لذلك نعرضها كنطاق من ثلاثة أرقام: حد أدنى، وقيمة مرجحة، وحد أعلى.",
      "الحد الأدنى يعكس سيناريو متحفظاً: نمو أبطأ وتكلفة تمويل أعلى. الحد الأعلى يعكس سيناريو متفائلاً. والقيمة المرجحة هي النقطة الوسطى التي يتجمع حولها أغلب التقديرات. كلما كان النطاق ضيقاً دلّ ذلك على وضوح أكبر في رؤية الشركة، وكلما اتسع دلّ على عدم يقين أكبر.",
      "في مثال البنك التجاري الدولي (COMI) يمتد النطاق من 92 إلى 96 جنيهاً بقيمة مرجحة 94 جنيهاً. النطاق هنا ضيق نسبياً. أما الفرق بين السعر الحالي والقيمة المرجحة فيُسمى هامش الأمان أو الارتفاع المحتمل بحسب اتجاهه، وهو رقم وصفي لا يعني أن السعر سيتحرك نحو القيمة المرجحة في وقت محدد.",
      "من الأخطاء الشائعة معاملة القيمة العادلة كسعر مستهدف مضمون. السوق قد يبقى بعيداً عن القيمة العادلة لفترة طويلة، وقد تتغير القيمة نفسها عند صدور نتائج جديدة أو تغيّر أسعار الفائدة. القيمة العادلة بوصلة وليست خريطة.",
      "ومن الأخطاء أيضاً مقارنة قيمة عادلة قديمة بسعر اليوم. تأكد دائماً من تاريخ التقدير والافتراضات التي بُني عليها، وأعد النظر فيه كلما صدر إفصاح مهم.",
      "وتفيد القيمة العادلة أكثر حين تقرأها مع مكرر الربحية وعائد التوزيعات ونسبة الدين إلى حقوق الملكية. التقاء عدة مؤشرات في اتجاه واحد يمنح الصورة ثقة أكبر من مؤشر وحيد.",
      "كيف تُبنى هذه الأرقام؟ تعتمد التقديرات عادة على نماذج تخصم التدفقات النقدية المتوقعة، أو على مقارنة مضاعفات الشركة بمضاعفات شركات مشابهة، أو على مزيج منهما. وكل نموذج يحتاج افتراضات: معدل النمو، ومعدل الخصم، واستمرارية الهوامش. تغيير افتراض واحد قد يحرك الناتج بشكل ملحوظ، وهذا سبب إضافي لعرض نطاق بدل رقم مفرد، ولتذكيرك بأن الدقة الظاهرة في الرقم قد تكون أكبر من الدقة الفعلية.",
      "والاستخدام الأمثل للنطاق هو وضعه بجانب السعر الحالي ومراقبة الاتجاه. إذا تحرك السعر داخل النطاق فالسوق يتفق تقريباً مع التقدير. وإذا خرج عنه صعوداً أو هبوطاً فاسأل: هل تغيرت المعطيات فعلاً، أم أن السوق يبالغ أو يتشاءم؟ ولا تقفز مباشرة إلى استنتاج، بل ارجع إلى الإفصاحات والنتائج الأخيرة. هكذا تصبح القيمة العادلة أداة تفكير لا أداة تنبؤ.",
      "ومن المفيد أيضاً أن تعرف أن النطاق الضيق لا يعني دائماً أن التقدير صحيح، وإنما يعني أن الافتراضات المستخدمة متقاربة. قد تتفق التقديرات كلها على فرضية خاطئة. لهذا يجب أن تضيف إلى القيمة العادلة قراءة مستقلة لمخاطر الشركة، وجودة إدارتها، وبيئتها التنظيمية. فالقيمة العادلة جزء من الصورة، وليست الصورة كلها، وأفضل القرارات تُبنى على أكثر من مصدر وأكثر من مؤشر.",
      "هذه المادة وصفية وتعليمية، وليست توصية بالشراء أو البيع."
    ],
    "category": "strategy",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-23",
    "readMinutes": 3
  },
  {
    "slug": "dollar-and-egx-stocks",
    "title": "The dollar and the Egyptian market: how the exchange rate reaches company results",
    "titleAr": "الدولار والبورصة المصرية: كيف يؤثر سعر الصرف على الشركات",
    "excerpt": "Why exporters can gain from a weaker pound while importers are squeezed, and how to read a stock's sensitivity to the dollar.",
    "excerptAr": "لماذا تستفيد شركات التصدير من ضعف الجنيه وتتضرر شركات الاستيراد، وكيف تقرأ حساسية السهم للدولار.",
    "body": [
      "The dollar rate against the pound is one of the most important variables for listed companies' results, but the effect is not the same for everyone. What matters is where a company's revenue comes from and in which currency its costs are paid.",
      "An exporter sells in dollars and pays a large part of its expenses in pounds. When the pound weakens, its revenue in pounds rises while local costs stay roughly the same, so the profit margin improves. A company that imports raw materials or equipment in dollars and sells locally in pounds carries a higher cost and may not be able to pass all of it on to customers.",
      "This is why export sectors such as petrochemicals and cables are seen as a direct hedge against inflation and a weaker currency. In today's reference briefing dated 29 November 2026 the pound is stable around 48.55 per dollar ahead of the treasury bill auction, and these sectors keep an attractive valuation.",
      "Foreign currency debt is another factor. A company with dollar debt sees its burden in pounds grow when the currency weakens, even if its business is sound. So always look at the debt structure together with the revenue structure.",
      "Then there is pricing power: can the company raise prices when its costs rise? A company that passes costs on to customers within weeks absorbs the shock better than one with long-term contracts at fixed prices.",
      "When analysing any stock ask three questions: what share of revenue is tied to the dollar, what share of costs, and how large is the foreign debt? The answers give a first picture of sensitivity without a complex model.",
      "To apply this in practice, build a simple table for each stock on your watchlist: share of revenue in dollars, share of costs in dollars, foreign debt, and the company's ability to raise prices. You do not need exact figures at first. A rough label of high, medium or low is enough. Then revisit the label with each new disclosure or set of results, because a quarterly report may reveal that the company signed new export contracts or changed its funding structure.",
      "Remember that the relationship is not fixed. The pound may weaken and exporters benefit, but higher local prices and labour and energy costs can take back part of the gain over time. The pound may strengthen and exporters' revenue in pounds may fall even though their business is sound. So a hedge against the dollar is not a guarantee. It describes the direction of sensitivity under certain conditions.",
      "This is a descriptive, educational reading, not a call to buy or sell."
    ],
    "bodyAr": [
      "سعر الدولار مقابل الجنيه من أهم المتغيرات التي تؤثر على نتائج الشركات المقيدة، لكن الأثر ليس واحداً على الجميع. ما يهم هو من أين تأتي إيرادات الشركة وبأي عملة تُدفع تكاليفها.",
      "الشركة المصدّرة تبيع بالدولار وتدفع جزءاً كبيراً من مصروفاتها بالجنيه. حين يضعف الجنيه ترتفع إيراداتها بالجنيه بينما تبقى تكاليفها المحلية كما هي تقريباً، فيتحسن هامش الربح. في المقابل الشركة التي تستورد خاماتها أو معداتها بالدولار وتبيع محلياً بالجنيه تتحمل تكلفة أعلى وقد لا تستطيع تمرير الزيادة بالكامل للعملاء.",
      "لهذا يُنظر إلى القطاعات التصديرية، كالبتروكيماويات والأسلاك والكابلات، على أنها تحوط مباشر ضد التضخم وضعف العملة. وفي إحاطة اليوم المرجعية بتاريخ 29 نوفمبر 2026 استقر الجنيه عند 48.55 للدولار مع ترقب عطاء أذون الخزانة، وتحافظ هذه القطاعات على جاذبية التقييم.",
      "الدين بالعملة الأجنبية عنصر آخر. شركة تحمل ديوناً بالدولار تتضاعف أعباؤها بالجنيه عند ضعف العملة حتى لو كانت أعمالها سليمة. لذلك انظر دائماً إلى هيكل الدين مع هيكل الإيرادات.",
      "ثم هناك المرونة التسعيرية: هل تستطيع الشركة رفع أسعارها حين ترتفع تكلفتها؟ شركة تمرر التكلفة لعملائها خلال أسابيع تتحمل الصدمة أفضل من شركة عقودها طويلة الأجل بأسعار ثابتة.",
      "عند تحليل أي سهم اسأل ثلاثة أسئلة: ما حصة الإيرادات المرتبطة بالدولار؟ ما حصة التكاليف المرتبطة به؟ وما حجم الدين الأجنبي؟ الإجابات تعطيك صورة أولية عن الحساسية دون الحاجة إلى نموذج معقد.",
      "ولتطبيق ذلك عملياً، اصنع جدولاً بسيطاً لكل سهم في قائمة متابعتك: نسبة الإيرادات بالدولار، ونسبة التكاليف بالدولار، والدين الأجنبي، وقدرة الشركة على رفع الأسعار. لا تحتاج إلى أرقام دقيقة في البداية، يكفي تصنيف مبدئي: مرتفع أو متوسط أو منخفض. ثم راجع التصنيف مع كل إفصاح أو نتائج جديدة، فقد يكشف تقرير ربع سنوي أن الشركة وقّعت عقود تصدير جديدة أو غيّرت هيكل تمويلها.",
      "وتذكّر أن العلاقة ليست حتمية. قد يضعف الجنيه فتتأثر الشركات المصدّرة إيجاباً، لكن ارتفاع الأسعار المحلية ونفقات العمالة والطاقة قد يقتطع جزءاً من المكسب مع الوقت. وقد يقوى الجنيه فتتراجع إيرادات المصدّرين بالجنيه رغم سلامة أعمالهم. لذلك فالتحوط ضد الدولار ليس ضماناً، بل هو وصف لاتجاه الحساسية في ظروف معينة.",
      "وهناك بعد زمني لا يجب إهماله. أثر تغير سعر الصرف لا يظهر دفعة واحدة في النتائج، فقد تمر أشهر قبل أن تنعكس العقود الجديدة والأسعار المحدثة على الأرباح المعلنة. لذلك قد ترتفع أسهم المصدّرين قبل صدور النتائج لأن السوق يتوقع الأثر، ثم تهدأ عند الإعلان إن جاءت الأرقام كما هو متوقع. افهم أن السوق ينظر إلى الأمام، وأن الأرقام المعلنة تصف الماضي.",
      "يمكنك تطبيق هذه الخطوات على أي شركة داخل Stockscene، ثم سؤال الوكيل الذكي ليعرض لك الواقعة والتحليل والتفسير منفصلة، مع بقاء القرار النهائي لك.",
      "هذه قراءة تعليمية وصفية، وليست دعوة للبيع أو الشراء."
    ],
    "category": "markets",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-20",
    "readMinutes": 3
  },
  {
    "slug": "interest-rates-and-stocks",
    "title": "Interest rates and stocks: why investors watch the central bank",
    "titleAr": "أسعار الفائدة والأسهم: لماذا يهتم المستثمر بقرارات البنك المركزي",
    "excerpt": "Rates reach stocks through three channels: the cost of debt, competition from savings, and the valuation of future earnings.",
    "excerptAr": "الفائدة تؤثر على الأسهم من ثلاث قنوات: تكلفة الدين، ومنافسة الادخار، وتقييم الأرباح المستقبلية.",
    "body": [
      "The interest rate is the price of money. When that price changes, every investor's and every company's arithmetic changes with it. To understand its effect on the stock market you can trace it through three clear channels.",
      "The first channel is the cost of debt. A company heavy with loans pays more interest when rates rise, so its net profit falls. That is why we watch debt to equity and interest coverage, the ability of operating profit to pay the interest. For Commercial International Bank (COMI) the debt to equity ratio is 0.45, which helps read sensitivity but is not enough on its own.",
      "The second channel is competition from savings. When yields on certificates and treasury bills rise, they become a more attractive alternative to shares, so an investor asks for a higher return to accept market risk. When rates fall the opposite happens and liquidity may drift gradually toward equities. This is why treasury bill auctions are an event the market waits for.",
      "The third channel is the valuation of future earnings. Profits that arrive years from now are discounted at the interest rate to find their value today. The higher the rate, the lower the present value of those profits. Companies whose value rests on distant growth are affected more, while companies paying steady dividends now are affected less.",
      "The effect is not the same across sectors. Banks may gain from a wider margin between lending and deposit rates, but face other risks. Real estate developers feel the cost of financing on buyers and on the company at once. So the answer depends on the business model.",
      "When following a new rate decision, ask: was it expected? The market prices expectations in advance, and the surprise moves prices more than the decision itself. Then ask: which companies on my watchlist are most sensitive given their debt and their payouts?",
      "An example of practical thinking: suppose a new rate cut has been announced. First ask whether the market expected it. Then look at your watchlist and sort it: who carries heavy debt and gains from lower costs? Who relies on the interest margin and may be hurt? Whose high dividend may look less attractive next to savings if rates rise? These questions turn macro news into a reading specific to your portfolio.",
      "Remember that interest rates are not the only factor and should not be used to explain every move. Rates interact with the exchange rate, inflation, company earnings and liquidity. Sometimes the market rises while rates rise because nominal earnings grow faster. So use rates as one factor in your reading, not as a ready explanation for everything.",
      "This material is descriptive and educational, not a call to buy or sell."
    ],
    "bodyAr": [
      "سعر الفائدة هو ثمن المال. وحين يتغير هذا الثمن تتغير حسابات كل مستثمر وكل شركة. لفهم أثره على البورصة يمكن تتبعه عبر ثلاث قنوات واضحة.",
      "القناة الأولى هي تكلفة الدين. الشركة المثقلة بالقروض تدفع فوائد أعلى عند ارتفاع الفائدة، فينخفض صافي ربحها. لذلك تُراقب نسبة الدين إلى حقوق الملكية، وتغطية الفوائد، وهي قدرة الأرباح التشغيلية على سداد الفوائد. في مثال البنك التجاري الدولي (COMI) تبلغ نسبة الدين إلى حقوق الملكية 0.45، وهي نسبة تساعد على قراءة الحساسية لكنها لا تكفي وحدها.",
      "القناة الثانية هي منافسة الادخار. حين ترتفع العوائد على الشهادات وأذون الخزانة تصبح بديلاً أكثر جاذبية للأسهم، فيطلب المستثمر عائداً أعلى ليقبل مخاطرة السوق. وحين تنخفض الفائدة يحدث العكس، وقد تتجه السيولة تدريجياً نحو الأسهم. وهذا ما يجعل عطاءات أذون الخزانة حدثاً يترقبه السوق.",
      "القناة الثالثة هي تقييم الأرباح المستقبلية. الأرباح التي ستأتي بعد سنوات تُخصم بسعر الفائدة لتعرف قيمتها اليوم. كلما ارتفعت الفائدة قلّت القيمة الحالية لتلك الأرباح، وتتأثر أكثر الشركات التي تعتمد قيمتها على نمو بعيد، بينما تتأثر أقل الشركات التي توزع أرباحاً مستقرة الآن.",
      "الأثر ليس واحداً على كل القطاعات. البنوك قد تستفيد من اتساع الهامش بين الفائدة على الإقراض والفائدة على الودائع، لكنها تواجه مخاطر أخرى. وشركات التطوير العقاري تتأثر بتكلفة التمويل على المشترين وعلى الشركة معاً. لذلك يختلف الجواب باختلاف نموذج العمل.",
      "عند متابعة قرار فائدة جديد اسأل: هل كان متوقعاً؟ فالسوق يسعّر التوقعات مسبقاً، والمفاجأة هي التي تحرك الأسعار أكثر من القرار نفسه. ثم اسأل: أي الشركات في قائمة متابعتي أكثر حساسية بحسب دينها وتوزيعاتها؟",
      "مثال على التفكير العملي: افترض أن قراراً جديداً بخفض الفائدة صدر. اسأل أولاً هل كان السوق يتوقعه؟ ثم انظر إلى أسهم قائمتك وصنفها: من عليه ديون كبيرة فيستفيد من انخفاض التكلفة؟ ومن يعتمد على هامش الفائدة فقد يتأثر سلباً؟ ومن يوزع أرباحاً مرتفعة فقد يصبح أقل جاذبية نسبياً أمام الادخار إن ارتفعت الفائدة؟ هذه الأسئلة تحوّل الخبر الكلي إلى قراءة خاصة بمحفظتك.",
      "وتذكر أن الفائدة ليست العامل الوحيد، ولا يجوز تفسير كل حركة بها. تتفاعل الفائدة مع سعر الصرف والتضخم وأرباح الشركات والسيولة. وأحياناً يرتفع السوق مع ارتفاع الفائدة لأن الأرباح الاسمية تنمو بسرعة أكبر. لذلك استخدم الفائدة كأحد العوامل في قراءتك، وليس كتفسير جاهز لكل شيء.",
      "ويجب أن تفرق بين الفائدة الاسمية والفائدة الحقيقية. الفائدة الحقيقية هي الاسمية بعد خصم التضخم، وهي التي تحدد في النهاية جاذبية الادخار مقارنة بالأسهم. قد ترتفع الفائدة الاسمية بينما تبقى الحقيقية منخفضة أو سالبة إذا كان التضخم مرتفعاً. وفي هذه الحالة لا يكون الادخار منافساً قوياً كما يبدو. هذا التمييز يمنعك من استنتاجات متسرعة عند قراءة أخبار الفائدة.",
      "هذه المادة وصفية وتعليمية، وليست دعوة للشراء أو البيع."
    ],
    "category": "markets",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-17",
    "readMinutes": 3
  },
  {
    "slug": "market-liquidity-explained",
    "title": "Market liquidity: reading the money flow behind prices",
    "titleAr": "السيولة في البورصة: كيف تقرأ حركة الأموال خلف الأسعار",
    "excerpt": "Trading volume is more than a number. Learn to tell quiet institutional liquidity from a passing burst of excitement.",
    "excerptAr": "حجم التداول ليس مجرد رقم. تعلم كيف تفرق بين سيولة مؤسسية هادئة وحماس عابر.",
    "body": [
      "Liquidity in a stock market means two things: how easily a stock can be bought or sold without moving its price much, and how much money is flowing into the market or a sector. Both reveal part of the story that prices alone do not.",
      "The simplest indicator is trading volume against its average. A stock that normally trades a certain amount and suddenly doubles deserves a look: is there a new disclosure, institutional buying, or only a short burst of speculation? In our watchlist tool we flag volume above 1.8 times the average as a prompt to stop and read, not as a decision signal.",
      "The difference between institutional and individual liquidity matters. Large institutions enter and exit over days so as not to move the price against themselves, which shows up as steady buying in leading names such as banks. Individuals often move fast behind news, producing sharp short spikes.",
      "In the reference briefing dated 29 November 2026 the reading pointed to continued institutional buying in banks after CIB's results, and record liquidity heading to Elsewedy alongside regional energy project expansions. These are examples of describing liquidity in plain language instead of bare numbers.",
      "Liquidity also bears on risk. A thinly traded stock can be hard to sell at a fair price when you need to, and the gap between the buying and selling price may be wide. So it helps to know any stock's average trading volume before building a decision on it.",
      "Liquidity should not be read alone. Rising volume with a rising price differs from rising volume with a falling price. Read volume together with the trend, the news and the valuation.",
      "A practical way to follow it: pick five stocks from your list, note each one's average trading volume, and watch for the days when volume clearly exceeds the average. Each time, look for the reason: a disclosure, results, sector news, or nothing visible. The days with no announced reason deserve the most attention, because they may come before news or reflect a large move that not everyone knows about.",
      "Liquidity also changes from session to session. It quietens before holidays and in waiting periods and builds after large disclosures. So do not judge a stock from one session. Use the average of several weeks and compare volume with the liquidity of the market as a whole, since a rise in one stock may reflect general activity rather than an event specific to it.",
      "This is a descriptive, educational reading, not a recommendation to buy or sell."
    ],
    "bodyAr": [
      "السيولة في البورصة تعني أمرين: مدى سهولة بيع السهم أو شرائه دون تحريك سعره بشكل كبير، وحجم الأموال التي تتدفق إلى السوق أو القطاع. وكلاهما يكشف جزءاً من القصة التي لا تظهرها الأسعار وحدها.",
      "أبسط مؤشر هو حجم التداول مقارنة بمتوسطه. سهم يتداول عادة بكمية معينة ثم يتضاعف حجمه فجأة يستحق النظر: هل هناك إفصاح جديد؟ هل هناك دخول مؤسسي؟ أم مجرد نشاط مضاربة قصير؟ في أداة متابعة قائمة الأسهم نراقب الحجم حين يتجاوز 1.8 ضعف المتوسط كإشارة لوقفة قراءة وليس كإشارة قرار.",
      "الفرق مهم بين السيولة المؤسسية والسيولة الفردية. المؤسسات الكبيرة تدخل وتخرج على مدى أيام حتى لا تحرك السعر ضدها، فتظهر كزخم شرائي مستمر في أسهم القطاع القيادية، مثل البنوك. أما الأفراد فغالباً ما يتحركون بسرعة خلف الأخبار فتظهر قفزات حادة قصيرة.",
      "في الإحاطة المرجعية بتاريخ 29 نوفمبر 2026 أشارت القراءة إلى زخم شرائي مستمر للمؤسسات في قطاع البنوك بعد نتائج CIB، وإلى سيولة قياسية تتجه لسهم السويدي مع توسعات مشروعات الطاقة الإقليمية. هذه أمثلة على كيف يمكن وصف السيولة بلغة واضحة بدل الأرقام المجردة.",
      "السيولة تؤثر أيضاً على المخاطر. السهم قليل السيولة قد يصعب بيعه عند الحاجة بسعر عادل، وقد تكون الفروق بين سعر الشراء والبيع كبيرة. لهذا يُنصح بمعرفة متوسط حجم تداول أي سهم قبل أن تبني عليه قراراً.",
      "ولا تُفسَّر السيولة منفردة. ارتفاع الحجم مع ارتفاع السعر يختلف عن ارتفاع الحجم مع هبوطه. اقرأ الحجم مع الاتجاه ومع الأخبار ومع التقييم.",
      "طريقة عملية للمتابعة: اختر خمسة أسهم في قائمتك، ودوّن متوسط حجم تداول كل منها، ثم راقب الأيام التي يتجاوز فيها الحجم المتوسط بوضوح. في كل مرة، ابحث عن السبب: إفصاح، أو نتائج، أو خبر قطاعي، أو لا شيء ظاهر. الأيام التي لا تجد لها سبباً معلناً هي الأحق بالانتباه، لأنها قد تسبق خبراً أو تعكس حركة كبيرة لا يعرفها الجميع.",
      "كما أن السيولة تتغير بين جلسة وأخرى. قبل العطلات وفي أوقات الترقب تهدأ، وبعد الإفصاحات الكبيرة تتصاعد. فلا تحكم على سهم من جلسة واحدة. استخدم متوسط عدة أسابيع، وقارن الحجم بسيولة السوق ككل، فقد يكون الارتفاع في السهم انعكاساً لنشاط عام وليس حدثاً خاصاً به.",
      "ولا تنس أن السيولة تقاس أيضاً بعمق السوق، أي كمية الأوامر المتاحة قرب السعر الحالي. السهم الذي يظهر عليه حجم كبير لكن أوامره قليلة العمق قد يتحرك بعنف مع أي أمر كبير. لذلك فإن السهم الجيد السيولة هو الذي يمكنك الدخول فيه والخروج منه بسهولة وبفارق سعري ضيق. اجعل هذا الاعتبار جزءاً من قرارك، خصوصاً إذا كان مبلغك كبيراً نسبياً.",
      "هذه قراءة تعليمية وصفية، وليست توصية بالبيع أو الشراء."
    ],
    "category": "markets",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-14",
    "readMinutes": 3
  },
  {
    "slug": "dividends-vs-savings",
    "title": "Dividends versus savings: how to compare the two returns fairly",
    "titleAr": "توزيعات الأرباح مقابل الادخار: كيف تقارن العائدين بشكل عادل",
    "excerpt": "Dividend yield and the return on a savings certificate look alike, but they differ in risk and in how reliable they are.",
    "excerptAr": "عائد التوزيعات والعائد على الشهادات يبدوان متشابهين، لكن بينهما فروقاً في المخاطر والاستمرارية.",
    "body": [
      "When an investor compares a dividend-paying stock with a fixed-return savings product, there is a pull to compare just two numbers. A fair comparison looks at four things: the size of the return, how reliable it is, its risks, and whether the principal can grow.",
      "Dividend yield is the yearly dividend per share divided by the current share price. For Commercial International Bank (COMI) the yield is 6.4%. That number describes what was paid, not a promise of what will be paid. Dividends are a board decision approved by the general assembly, and they can rise, fall or stop.",
      "A fixed-return savings product gives a return set in advance for the whole term, but it usually does not grow with the economy and it is eroded by inflation. The real return is the return after inflation, and that is the comparison that matters most.",
      "The core difference is risk. A share price moves daily and can fall by more than the dividend itself, so a high dividend with a falling price may not make up for the loss in principal. The principal of a guaranteed product does not fluctuate.",
      "To judge whether a dividend will last, look at the payout ratio, the stability of earnings across years and the debt. A company that pays out most of its profit and carries heavy debt is more exposed to a cut than one that keeps a margin.",
      "Do not forget taxes and fees, which differ between the two. Add up everything that applies to your case before judging.",
      "An example of how to compare: write the stock's current dividend yield, then the savings return available to you, then estimate expected inflation, and ask how much of each return is left after inflation. Then add the risk element: what happens to the principal if the price falls during the year? Then the reliability element: does the company have a regular payout record? These five questions give a more honest comparison than simply putting two numbers side by side.",
      "Do not look at the dividend as income only, but as part of total return, since a share's total return combines dividends and the change in price. A stock that pays little but grows may beat one that pays a lot and does not grow, and the reverse is possible too. What matters is knowing what you are looking for: regular income, growth in principal, or a mix of both.",
      "Finally, it is not necessary to pick one. Many investors split their money between fixed and variable instruments according to their goals and horizon. This material is descriptive and educational, not investment advice."
    ],
    "bodyAr": [
      "حين يقارن المستثمر بين سهم يوزع أرباحاً ووعاء ادخار بعائد ثابت، يميل إلى مقارنة رقمين فقط. لكن المقارنة العادلة تحتاج إلى النظر في أربعة أشياء: حجم العائد، واستمراره، ومخاطره، وإمكانية نمو أصل المبلغ.",
      "عائد التوزيعات هو التوزيع السنوي للسهم مقسوماً على سعر السهم الحالي. في مثال البنك التجاري الدولي (COMI) يبلغ العائد 6.4%. هذا رقم وصفي لما وُزّع، وليس وعداً بما سيُوزّع. فالتوزيعات قرار يتخذه مجلس الإدارة وتقره الجمعية العامة، وقد ترتفع أو تنخفض أو تتوقف.",
      "أما الادخار بعائد ثابت فيعطيك عائداً محدداً مسبقاً طوال مدة الوعاء، لكنه عادة لا ينمو بنمو الشركات، ويتأثر بالتضخم. العائد الحقيقي هو العائد بعد خصم التضخم، وهذه هي المقارنة الأهم.",
      "الفرق الجوهري هو المخاطرة. سعر السهم يتحرك يومياً، فقد يرتفع أو ينخفض بما يفوق قيمة التوزيع نفسه. فالتوزيع المرتفع مع هبوط في السعر قد لا يعوض الخسارة في أصل المبلغ. بينما أصل المبلغ في الوعاء المضمون لا يتذبذب.",
      "ولتقييم استمرارية التوزيع انظر إلى نسبة التوزيع من الأرباح، وإلى استقرار الأرباح عبر السنوات، وإلى الدين. شركة توزع معظم أرباحها وعليها ديون كبيرة أكثر عرضة لخفض التوزيع من شركة تحتفظ بهامش.",
      "كذلك لا تنس الضرائب والرسوم، فهي تختلف بين الأداتين. اجمع كل ما يخص حالتك قبل أن تحكم.",
      "مثال على طريقة المقارنة: اكتب عائد التوزيعات الحالي للسهم، ثم عائد الادخار المتاح لك، ثم قدّر التضخم المتوقع، ثم اسأل كم يبقى من كل عائد بعد التضخم. بعد ذلك أضف عنصر المخاطرة: ما الذي يحدث لأصل المبلغ إذا تراجع السعر خلال العام؟ ثم عنصر الاستمرارية: هل للشركة سجل توزيعات منتظم؟ هذه الأسئلة الخمسة تعطيك مقارنة أصدق من مجرد وضع رقمين بجانب بعضهما.",
      "ولا تنظر إلى التوزيع كدخل فقط، بل كجزء من العائد الكلي، فالعائد الكلي للسهم يجمع التوزيعات وتغير السعر. سهم يوزع قليلاً لكنه ينمو قد يتفوق على سهم يوزع كثيراً ولا ينمو. والعكس ممكن أيضاً. المهم أن تعرف ما الذي تبحث عنه: دخلاً دورياً، أم نمواً في أصل المبلغ، أم مزيجاً منهما.",
      "ومن الجوانب التي تُهمل كثيراً توقيت العائد. التوزيعات تصل في مواعيد محددة خلال العام، وأحياناً مرة واحدة فقط، بينما قد تصرف شهادات الادخار عائدها شهرياً أو ربع سنوياً. إذا كنت تعتمد على العائد كدخل دوري فهذا الفرق في التوقيت مهم لخطتك المالية. ضع جدولاً زمنياً لما تتوقع استلامه، وقارنه باحتياجاتك الفعلية بدل الاكتفاء بالنسبة السنوية.",
      "يمكنك تطبيق هذه الخطوات على أي شركة داخل Stockscene، ثم سؤال الوكيل الذكي ليعرض لك الواقعة والتحليل والتفسير منفصلة، مع بقاء القرار النهائي لك.",
      "وأخيراً، ليس من الضروري الاختيار بين الأمرين. كثير من المستثمرين يوزعون أموالهم بين أدوات ثابتة وأخرى متغيرة بحسب أهدافهم ومدة الاستثمار. هذه المادة وصفية وتعليمية، وليست نصيحة استثمارية."
    ],
    "category": "strategy",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-11",
    "readMinutes": 3
  },
  {
    "slug": "risk-management-basics",
    "title": "Risk management: simple rules that protect a portfolio before it chases returns",
    "titleAr": "إدارة المخاطر: قواعد بسيطة تحمي محفظتك قبل أن تبحث عن العائد",
    "excerpt": "Diversification, position size and preparing for the bad scenario: three ideas that come before any search for returns.",
    "excerptAr": "التنويع وحجم المركز والاستعداد للسيناريو السيئ، ثلاثة مفاهيم تسبق أي بحث عن الأرباح.",
    "body": [
      "Most investors begin with the question: how much can I make? A better start is: how much can I lose without damaging my goal? Risk management is not pessimism. It is what keeps you in the market long enough to benefit from its opportunities.",
      "The first rule is position size. One stock should not be so large a share of your portfolio that a single mistake affects everything. Decide the maximum weight for any stock in advance and keep to it even when an opportunity looks tempting.",
      "The second rule is real diversification. Owning five bank stocks is not diversification, because they respond to the same factors: interest rates and asset quality. Diversification means combining sectors that move for different reasons, such as banks, exporters, real estate and energy, while checking how their movements relate.",
      "The third rule is to know the source of risk in each stock. Some are sensitive to the dollar, some to interest rates, some to regulatory decisions. In Stockscene we show a stock's sensitivity to the dollar and to rates on a scale of 0 to 100 so you can see where your portfolio's risk is concentrated.",
      "The fourth rule is to set the review point before you enter, not after. Ask yourself: what would have to happen for me to change my mind? When you write that down in advance you decide calmly instead of under the pressure of a fall.",
      "The fifth rule is personal liquidity. Do not put money into shares that you may need within months. Being forced to sell at a bad time is the most common cause of realised losses.",
      "A practical example: before adding a new stock, ask three questions. Does it raise my concentration in a sector I already hold? What share of the portfolio will it be if its price moves sharply? And what would make me reconsider it? Then write the answers in one line. This simple habit makes every decision documented and reviewable, and protects you from decisions built on momentary excitement.",
      "Remember that risk management does not remove losses, but it makes them bearable. No one is right on every decision, and professionals themselves are wrong often. The difference is that their losses are relatively small because their positions are sized and their risks are known in advance. Your aim is to build a portfolio you can sleep with, not one that depends on being lucky.",
      "Finally, review your portfolio at regular intervals, not daily. Daily review adds emotion without adding knowledge. This material is educational and descriptive, not investment advice and not a call to buy or sell."
    ],
    "bodyAr": [
      "أغلب المستثمرين يبدأون بسؤال: كم يمكنني أن أربح؟ والأفضل أن يبدأوا بسؤال: كم يمكنني أن أخسر دون أن يتأثر هدفي؟ إدارة المخاطر ليست تشاؤماً، بل هي ما يبقيك في السوق طويلاً بما يكفي لتستفيد من فرصه.",
      "القاعدة الأولى هي حجم المركز. لا يصح أن يكون سهم واحد نسبة كبيرة من محفظتك بحيث يؤثر خطأ واحد على كل شيء. حدد مسبقاً أقصى نسبة لأي سهم، والتزم بها حتى لو بدت الفرصة مغرية.",
      "القاعدة الثانية هي التنويع الحقيقي. امتلاك خمسة أسهم بنكية ليس تنويعاً، لأنها تتأثر بالعوامل نفسها: الفائدة وجودة الأصول. التنويع هو الجمع بين قطاعات تتحرك لأسباب مختلفة، كالبنوك والتصدير والعقارات والطاقة، مع النظر إلى ارتباط حركتها ببعضها.",
      "القاعدة الثالثة هي معرفة مصدر الخطر في كل سهم. بعض الأسهم حساسة للدولار، وبعضها للفائدة، وبعضها لقرارات تنظيمية. في Stockscene نعرض حساسية السهم للدولار والفائدة بمقياس من 0 إلى 100 حتى ترى أين يتركز خطر محفظتك.",
      "القاعدة الرابعة هي أن تحدد نقطة المراجعة قبل الدخول، لا بعده. اسأل نفسك: ما الذي لو حدث لغيّرت رأيي؟ حين تكتب ذلك مسبقاً تتخذ قرارك بهدوء بدل أن تتخذه تحت ضغط الهبوط.",
      "القاعدة الخامسة هي السيولة الشخصية. لا تستثمر في الأسهم مالاً قد تحتاجه خلال أشهر. فالاضطرار إلى البيع في وقت سيئ هو أكثر أسباب الخسائر المؤكدة شيوعاً.",
      "مثال تطبيقي: قبل أن تضيف سهماً جديداً، اسأل ثلاثة أسئلة. هل يزيد تركيزي في قطاع أملكه بالفعل؟ ما حصته من المحفظة إن تحرك سعره بشدة؟ وما الذي سيجعلني أعيد النظر فيه؟ ثم اكتب الإجابات في سطر واحد. هذه العادة البسيطة تجعل كل قرار موثقاً وقابلاً للمراجعة، وتحميك من القرارات المبنية على الحماس اللحظي.",
      "وتذكّر أن إدارة المخاطر لا تلغي الخسائر، لكنها تجعلها محتملة. لا أحد يصيب في كل قرار، والمحترفون أنفسهم يخطئون كثيراً. الفرق أن خسائرهم صغيرة نسبياً لأن مراكزهم موزونة وقراراتهم معروفة المخاطر مسبقاً. هدفك أن تبني محفظة يمكنك النوم معها، لا محفظة تعتمد على أن تكون محظوظاً.",
      "وهناك جانب نفسي لا يقل أهمية عن الحسابات. أغلب الأخطاء الكبيرة تحدث عند الخوف الشديد بعد هبوط، أو الحماس الشديد بعد صعود. وجود قواعد مكتوبة مسبقاً يعمل كحاجز يمنعك من التصرف تحت تأثير الانفعال. اقرأ قواعدك قبل أي قرار كبير، وإذا كنت ستخالفها فاسأل نفسك لماذا، وهل السبب معلومة جديدة أم مجرد شعور.",
      "يمكنك تطبيق هذه الخطوات على أي شركة داخل Stockscene، ثم سؤال الوكيل الذكي ليعرض لك الواقعة والتحليل والتفسير منفصلة، مع بقاء القرار النهائي لك.",
      "أخيراً، راجع محفظتك على فترات منتظمة لا يومياً. المراجعة اليومية تزيد الانفعال ولا تزيد المعرفة. هذه المادة تعليمية وصفية، وليست نصيحة استثمارية ولا دعوة للبيع أو الشراء."
    ],
    "category": "strategy",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-08",
    "readMinutes": 3
  },
  {
    "slug": "reading-financial-statements",
    "title": "Reading financial statements in five minutes: revenue, net income and debt",
    "titleAr": "قراءة القوائم المالية في خمس دقائق: الإيرادات وصافي الربح والدين",
    "excerpt": "Three numbers are enough for a first picture of any company, and how to compare them across years.",
    "excerptAr": "ثلاثة أرقام تكفي لتكوين صورة أولى عن أي شركة، وكيف تقارنها عبر السنوات.",
    "body": [
      "Financial statements look complicated, but a first picture of any company needs only three numbers: revenue, net income and debt. The details come later.",
      "Revenue tells you the size of the company's activity. Growth across the years signals expansion, but ask whether it is real growth in sales or the effect of higher prices and inflation. Comparing revenue growth with the inflation rate answers that.",
      "Net income is what is left after all expenses, interest and taxes. The net margin, net income divided by revenue, shows how much the company keeps from each pound it sells. Compare it across years and against similar companies, because margins differ widely between sectors.",
      "Debt determines how fragile a company is. Debt to equity measures how much of the funding is borrowed against shareholders' money. Interest coverage measures the ability of operating profit to pay the interest. High debt with volatile profit is a sensitive mix.",
      "Then look at operating cash flow. A company can show profit on paper without actually collecting the cash, for example when it sells on credit and does not collect. When cash flow follows earnings across the years you can trust their quality more.",
      "Watch the period and the accounting basis. Annual and quarterly statements are not compared directly, and figures reported in millions of pounds are easily confused with thousands. Read the heading and the unit first.",
      "Let us try the method on an example: take a company whose data is in Stockscene and open its annual income statement. Note revenue and net income for the last four years and work out the growth from each year to the one before. Then open the balance sheet and look at debt and equity. In a few minutes you will see whether growth is steady or patchy, and whether the company is leaning more on borrowing or reducing it. That first picture is enough to decide whether the company deserves a deeper read.",
      "One mistake worth watching is relying on a single year. An exceptional year with unusually high or low profit can mislead. Always look at the direction over several years, at the differences between quarters and at the events that explain the jumps. And when you do not understand a number, the best thing to do is go back to the disclosure text that accompanies the statements, which often explains the reasons.",
      "On each company page in Stockscene we show annual and quarterly statements side by side with sector averages so comparison is easy. This is educational, descriptive material, not a recommendation."
    ],
    "bodyAr": [
      "القوائم المالية تبدو معقدة، لكن صورة أولى عن أي شركة تحتاج إلى ثلاثة أرقام فقط: الإيرادات، وصافي الربح، والدين. ثم تأتي التفاصيل لاحقاً.",
      "الإيرادات تخبرك بحجم نشاط الشركة. ارتفاعها عبر السنوات يدل على توسع، لكن عليك أن تسأل: هل هو نمو حقيقي في المبيعات أم أثر ارتفاع الأسعار والتضخم؟ مقارنة نمو الإيرادات بمعدل التضخم تجيب عن هذا.",
      "صافي الربح هو ما يبقى بعد كل المصروفات والفوائد والضرائب. وهامش صافي الربح، أي صافي الربح مقسوماً على الإيرادات، يبين مقدار ما تحتفظ به الشركة من كل جنيه تبيعه. قارنه عبر السنوات وبين الشركات المتشابهة، فالهوامش تختلف جداً بين القطاعات.",
      "الدين يحدد مدى هشاشة الشركة. نسبة الدين إلى حقوق الملكية تقيس كم تمول الشركة من الاقتراض مقابل أموال المساهمين. وتغطية الفوائد تقيس قدرة الأرباح التشغيلية على سداد الفوائد. دين مرتفع مع أرباح متقلبة مزيج حساس.",
      "ثم انظر إلى التدفق النقدي التشغيلي. قد تحقق الشركة أرباحاً على الورق دون أن تحصل على النقد فعلاً، كأن تبيع بالأجل ولا تحصّل. حين يتابع التدفق النقدي الأرباح عبر السنوات تطمئن لجودتها.",
      "وانتبه إلى الفترة والمعيار المحاسبي. القوائم السنوية والربع سنوية لا تُقارن مباشرة، والأرقام المعلنة بملايين الجنيهات يسهل الخلط بينها وبين الآلاف. اقرأ العنوان والوحدة أولاً.",
      "لنجرّب الطريقة على مثال: خذ شركة معلنة بياناتها في Stockscene وافتح قائمة الدخل السنوية. دوّن الإيرادات وصافي الربح لآخر أربع سنوات، واحسب النمو بين كل سنة والتي تسبقها. ثم افتح الميزانية وانظر إلى الدين وحقوق الملكية. في دقائق قليلة سترى إن كان النمو منتظماً أو متقطعاً، وإن كانت الشركة تزيد اعتمادها على الاقتراض أو تخفّضه. هذه الصورة الأولية تكفي لتقرر هل تستحق الشركة قراءة أعمق.",
      "ومن الأخطاء التي تستحق الانتباه الاعتماد على عام واحد. سنة استثنائية بأرباح مرتفعة أو منخفضة قد تضلل. انظر دائماً إلى اتجاه عدة سنوات، وإلى الفروق بين الفصول، وإلى الأحداث التي تفسر القفزات. وعندما لا تفهم رقماً ما، فأفضل ما تفعله هو الرجوع إلى نص الإفصاح المصاحب للقوائم، فغالباً ما يشرح الأسباب.",
      "ولا تنس مقارنة الشركة بنظيراتها في القطاع نفسه. رقم الدين أو الهامش لا يُفهم إلا بمقارنته بما يعتاده القطاع. بنك يحمل نسبة دين معينة قد يكون طبيعياً، وهي نفسها مرتفعة جداً لشركة صناعية. لذلك نعرض متوسطات القطاع بجانب أرقام كل شركة، حتى تكون المقارنة جزءاً من القراءة وليست خطوة إضافية تحتاج إلى بحث منفصل.",
      "يمكنك تطبيق هذه الخطوات على أي شركة داخل Stockscene، ثم سؤال الوكيل الذكي ليعرض لك الواقعة والتحليل والتفسير منفصلة، مع بقاء القرار النهائي لك.",
      "في صفحة كل شركة في Stockscene نعرض القوائم السنوية والربع سنوية جنباً إلى جنب مع متوسطات القطاع حتى تقارن بسهولة. هذه مادة تعليمية وصفية، وليست توصية."
    ],
    "category": "ai",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-05",
    "readMinutes": 3
  },
  {
    "slug": "global-markets-and-egx",
    "title": "Global markets and the Egyptian Exchange: what travels from abroad to home",
    "titleAr": "الأسواق العالمية والبورصة المصرية: ما الذي ينتقل من الخارج إلى الداخل",
    "excerpt": "The dollar, global rates, commodity prices and foreign investor sentiment: four channels that tie world markets to the Egyptian Exchange.",
    "excerptAr": "الدولار والفائدة العالمية وأسعار السلع ومعنويات المستثمرين الأجانب، أربع قنوات تربط أسواق العالم بالبورصة المصرية.",
    "body": [
      "The Egyptian Exchange is not an isolated island. What happens in the major markets reaches it through specific channels that can be traced, instead of feeling that the market moves for no reason.",
      "The first channel is the dollar and global interest rates. When rates rise in the large economies, safe assets become more attractive, capital tends to leave emerging markets, and both the pound and the exchange feel it. When global rates fall the opposite often happens.",
      "The second channel is commodity prices. Egyptian companies in petrochemicals, fertilisers and cables are affected by global oil, gas and copper prices, whether in input costs or in selling prices. Tracking each sector's main commodity explains part of its movement.",
      "The third channel is foreign investor sentiment. When the appetite for risk grows globally, money flows into emerging markets including Egypt, and when caution prevails it leaves. This movement shows up in liquidity and in leading stocks first.",
      "The fourth channel is regional events and large investment projects, which attract liquidity and change expectations for particular sectors, as with regional energy projects and real estate expansions.",
      "But do not over-connect. The Egyptian market has strong local drivers: local interest rates, the exchange rate, company earnings and domestic liquidity. It is better to separate what is global from what is local when explaining the move of a specific stock.",
      "To turn this into a habit, keep a small board where you follow four things each morning: the direction of the dollar globally, the mood of the major markets at the close, the price of your sectors' main commodity, and any announced regional event. It takes only minutes. The point is to read them as context, not as a signal. They tell you why the market may be quiet or tense today, but not what to do with a particular stock.",
      "It also helps to compare your stock's performance against the sector index and then the broad index. If the stock moves against the market with no clear outside reason, look for a company-specific factor. If it moves with the whole sector, the cause is probably general. This simple distinction saves you many wrong conclusions and teaches you to attribute a move to its real source.",
      "It helps to add two columns to your tracking sheet: what is the effect of the global factor, and what is the local evidence for it? This material is educational and descriptive, not a call to buy or sell."
    ],
    "bodyAr": [
      "البورصة المصرية ليست جزيرة معزولة. ما يحدث في الأسواق الكبرى ينعكس عليها عبر قنوات محددة يمكن تتبعها بدل الشعور بأن السوق يتحرك بلا سبب.",
      "القناة الأولى هي الدولار والفائدة العالمية. حين ترتفع الفائدة في الاقتصادات الكبرى يصبح الاحتفاظ بالأصول الآمنة أكثر جاذبية، فتميل رؤوس الأموال إلى الخروج من الأسواق الناشئة، ويتأثر سعر الجنيه وتتأثر البورصة. وحين تنخفض الفائدة العالمية يحدث العكس غالباً.",
      "القناة الثانية هي أسعار السلع. الشركات المصرية في البتروكيماويات والأسمدة والكابلات تتأثر بأسعار النفط والغاز والنحاس عالمياً، سواء في تكلفة مدخلاتها أو في أسعار بيعها. تتبع السلعة الرئيسية لكل قطاع يفسر جانباً من حركته.",
      "القناة الثالثة هي معنويات المستثمرين الأجانب. حين يزيد الإقبال على المخاطرة عالمياً تتدفق الأموال إلى الأسواق الناشئة ومنها مصر، وحين يسود الحذر تخرج. وتظهر هذه الحركة في السيولة وفي أسهم القيادة قبل غيرها.",
      "القناة الرابعة هي الأحداث الإقليمية والمشروعات الاستثمارية الكبرى، التي تجذب سيولة وتغير توقعات قطاعات بعينها، كما في مشروعات الطاقة الإقليمية والتوسعات العقارية.",
      "لكن لا تبالغ في الربط. للسوق المصري عوامله المحلية القوية: الفائدة المحلية، وسعر الصرف، وأرباح الشركات، وحجم السيولة المحلية. والأفضل أن تفصل ما هو عالمي عما هو محلي حين تفسر حركة سهم بعينه.",
      "لتحويل ذلك إلى عادة، اجعل لديك لوحة صغيرة تتابع فيها كل صباح أربعة أشياء: اتجاه الدولار عالمياً، ومزاج الأسواق الكبرى عند الإغلاق، وسعر السلعة الرئيسية لقطاعاتك، وأي حدث إقليمي معلن. لا تحتاج إلى أكثر من دقائق. والمهم أن تقرأها كسياق لا كإشارة، فهي تخبرك لماذا قد يكون السوق هادئاً أو متوتراً اليوم، لكنها لا تخبرك ماذا ستفعل بسهم معين.",
      "ومن المفيد أن تجرب مقارنة أداء سهمك بمؤشر القطاع ثم بالمؤشر العام. إذا تحرك السهم بعكس السوق دون سبب خارجي واضح، فابحث عن عامل خاص بالشركة. وإذا تحرك مع القطاع كله، فالسبب غالباً عام. هذا التمييز البسيط يوفر عليك كثيراً من الاستنتاجات الخاطئة، ويعلمك أن تنسب الحركة إلى مصدرها الصحيح.",
      "وتبقى نقطة أخيرة: الارتباط بين الأسواق يتغير بمرور الوقت. فترات الهدوء قد تجعل الأسواق تبدو مستقلة، وفترات التوتر تجعلها تتحرك معاً. لا تفترض علاقة ثابتة، بل راقبها بشكل دوري. وإذا لاحظت أن علاقة كانت قوية ضعفت، فهذه معلومة بحد ذاتها عن تغير ظروف السوق، وتستحق أن تعيد على ضوئها النظر في افتراضاتك.",
      "يمكنك تطبيق هذه الخطوات على أي شركة داخل Stockscene، ثم سؤال الوكيل الذكي ليعرض لك الواقعة والتحليل والتفسير منفصلة، مع بقاء القرار النهائي لك.",
      "وكلما كررت هذه الخطوات على شركات مختلفة صارت القراءة أسرع وأدق، وصار ما تعتبره معلومة مفيدة وما تعتبره ضجيجاً أوضح لك.",
      "ويفيد أن تضيف إلى جدول متابعتك عمودين: ما أثر العامل العالمي؟ وما الدليل المحلي على ذلك؟ هذه مادة تعليمية وصفية، وليست دعوة للبيع أو الشراء."
    ],
    "category": "markets",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-11-02",
    "readMinutes": 3
  },
  {
    "slug": "global-liquidity-and-emerging-markets",
    "title": "Global liquidity and what it means for emerging markets",
    "titleAr": "السيولة العالمية وأثرها على الأسواق الناشئة",
    "excerpt": "Rate expectations in developed markets set the tone for capital flows into emerging exchanges. Here is how to read that link without guessing.",
    "excerptAr": "توقعات أسعار الفائدة في الأسواق المتقدمة هي التي تحدد إيقاع تدفقات رؤوس الأموال نحو البورصات الناشئة، وهنا طريقة قراءة هذه العلاقة دون تخمين.",
    "body": [
      "Liquidity is the quiet variable behind most multi-month market moves. When funding costs in developed markets fall, allocators become more willing to hold assets that trade in less liquid currencies — and emerging exchanges typically see that appetite first in large-cap banks and industrials.",
      "The practical signal is not the headline policy rate but the direction of expectations. A market that has already priced three cuts reacts very differently to a cut than a market pricing none. That gap between what is expected and what is delivered is where index-level repricing happens.",
      "For a research workflow, the useful habit is pairing a macro read with a breadth read. If global liquidity is loosening but local breadth stays narrow — a handful of names carrying the index — the move is fragile and depends on flows rather than fundamentals.",
      "Nothing here is a forecast. It is a framework for asking better questions of the data you already have in front of you: who is participating, at what valuation, and funded by what."
    ],
    "bodyAr": [
      "السيولة هي المتغير الصامت الذي يقف خلف معظم تحركات الأسواق الممتدة لأشهر. فحين تنخفض تكلفة التمويل في الأسواق المتقدمة، يصبح المستثمرون أكثر استعداداً للاحتفاظ بأصول تُتداول بعملات أقل سيولة، وعادةً ما تظهر هذه الشهية في البورصات الناشئة أولاً عبر أسهم البنوك والصناعة الكبرى.",
      "الإشارة العملية ليست سعر الفائدة المعلن، بل اتجاه التوقعات. فالسوق الذي سعّر بالفعل ثلاثة تخفيضات يتفاعل بشكل مختلف تماماً عن سوق لم يُسعّر أي تخفيض. وهذه الفجوة بين المتوقع والفعلي هي المكان الذي تحدث فيه إعادة التسعير على مستوى المؤشر.",
      "في منهجية البحث، العادة المفيدة هي الجمع بين القراءة الكلية وقراءة اتساع السوق. فإذا كانت السيولة العالمية تتوسع بينما يظل اتساع السوق المحلي ضيقاً — أي عدد قليل من الأسهم يحمل المؤشر — فالحركة هشة وتعتمد على التدفقات لا على الأساسيات.",
      "لا شيء هنا يُعد توقعاً، بل هو إطار لطرح أسئلة أفضل على البيانات الموجودة أمامك: مَن المشارك، وعند أي تقييم، وبأي تمويل."
    ],
    "category": "markets",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-09-18",
    "readMinutes": 6
  },
  {
    "slug": "reading-disclosures-with-ai",
    "title": "Reading corporate disclosures with an AI layer",
    "titleAr": "قراءة الإفصاحات الشركية بمساعدة الذكاء الاصطناعي",
    "excerpt": "A disclosure is a legal document before it is an investment signal. Structured AI reading separates the event from the interpretation.",
    "excerptAr": "الإفصاح وثيقة قانونية قبل أن يكون إشارة استثمارية، والقراءة المنظمة بالذكاء الاصطناعي تفصل الواقعة عن التفسير.",
    "body": [
      "Most investors skim a disclosure for the number and move on. The problem is that the number rarely carries its own context: a profit jump driven by an asset sale and one driven by operating margin look identical in a headline.",
      "A structured reading separates four things — the factual event, the analysis of what changed, the specific line items affected, and the interpretation of why it may matter. Keeping those apart is what stops a summary from quietly becoming a recommendation.",
      "On Stockscene, every disclosure carries that four-part reading in both Arabic and English, alongside the original source reference. The point is traceability: you can always see which sentence came from the filing and which came from the analysis layer.",
      "AI is useful here precisely because disclosures are repetitive and structured. It is far less useful for predicting what a company will do next, and we deliberately do not use it that way."
    ],
    "bodyAr": [
      "معظم المستثمرين يمرّون على الإفصاح بحثاً عن الرقم فقط ثم ينصرفون، والمشكلة أن الرقم نادراً ما يحمل سياقه معه: فقفزة أرباح ناتجة عن بيع أصل وأخرى ناتجة عن تحسن هامش التشغيل تبدوان متطابقتين في العنوان.",
      "القراءة المنظمة تفصل أربعة عناصر: الواقعة كما وردت، وتحليل ما الذي تغيّر، والبنود المالية المتأثرة تحديداً، ثم تفسير سبب أهميتها المحتملة. الفصل بين هذه العناصر هو ما يمنع الملخص من أن يتحول ضمنياً إلى توصية.",
      "في Stockscene يحمل كل إفصاح هذه القراءة الرباعية بالعربية والإنجليزية، إلى جانب مرجع المصدر الأصلي. الهدف هو إمكانية التتبع: تستطيع دائماً أن تميّز الجملة القادمة من الإفصاح عن الجملة القادمة من طبقة التحليل.",
      "الذكاء الاصطناعي مفيد هنا تحديداً لأن الإفصاحات متكررة ومنظمة، وهو أقل فائدة بكثير في التنبؤ بما ستفعله الشركة لاحقاً، ونحن لا نستخدمه لهذا الغرض عن قصد."
    ],
    "category": "ai",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-09-10",
    "readMinutes": 5
  },
  {
    "slug": "momentum-indicators-without-the-noise",
    "title": "Momentum indicators without the noise",
    "titleAr": "مؤشرات الزخم بعيداً عن الضجيج",
    "excerpt": "RSI and MACD describe the recent past, not the near future. Used as context rather than triggers, they earn their place in a research process.",
    "excerptAr": "مؤشرا RSI و MACD يصفان الماضي القريب لا المستقبل، واستخدامهما كسياق لا كإشارات دخول هو ما يمنحهما قيمة حقيقية في منهجية البحث.",
    "body": [
      "An RSI of 72 does not mean a stock must fall. It means price has advanced quickly relative to its own recent range. Whether that is exhaustion or the early part of a trend depends entirely on what else is happening — volume, sector breadth, and the fundamental reason for the move.",
      "MACD has the same limitation with a different shape. It compares two moving averages, so it is always describing a relationship that has already formed. A crossover is confirmation, not prediction.",
      "The more disciplined use is layering: check the momentum reading, then ask whether the fundamental picture supports it. When momentum and fundamentals disagree, that disagreement is itself the most informative output.",
      "Historical patterns are not indicative of future results, and no single indicator should carry a decision on its own."
    ],
    "bodyAr": [
      "قراءة RSI عند 72 لا تعني أن السهم لا بد أن يهبط، بل تعني أن السعر ارتفع بسرعة مقارنة بنطاقه الأخير. وما إذا كان هذا إنهاكاً أم بداية اتجاه فيعتمد كلياً على ما يحدث حوله: أحجام التداول، واتساع القطاع، والسبب الأساسي وراء الحركة.",
      "ومؤشر MACD يعاني القيد نفسه بشكل مختلف، فهو يقارن متوسطين متحركين، أي أنه يصف دائماً علاقة تكوّنت بالفعل. والتقاطع تأكيد وليس تنبؤاً.",
      "الاستخدام الأكثر انضباطاً هو التراكب: اقرأ مؤشر الزخم أولاً، ثم اسأل هل تدعمه الصورة الأساسية للشركة. وحين يختلف الزخم مع الأساسيات، فإن هذا الاختلاف نفسه هو أكثر المخرجات إفادة.",
      "الأداء التاريخي ليس مؤشراً على النتائج المستقبلية، ولا ينبغي لأي مؤشر منفرد أن يحمل القرار وحده."
    ],
    "category": "technical",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-08-29",
    "readMinutes": 4
  },
  {
    "slug": "building-a-balanced-research-portfolio",
    "title": "Building a balanced research portfolio",
    "titleAr": "بناء محفظة بحثية متوازنة",
    "excerpt": "Concentration is the fastest route to both outperformance and ruin. Sector weighting is how a research portfolio stays legible.",
    "excerptAr": "التركيز هو أسرع طريق إلى التفوق وإلى الخسارة معاً، وتوزيع الأوزان القطاعية هو ما يجعل المحفظة البحثية قابلة للفهم.",
    "body": [
      "A portfolio built from your ten favourite ideas is usually a bet on two or three themes wearing ten different names. Banks, real estate and industrials often move on the same underlying variable, so nominal diversification can hide real concentration.",
      "A more honest check is to group holdings by what would hurt them, not by their listed sector. Interest-rate sensitivity, currency exposure, and commodity input costs cut across sector labels.",
      "Position sizing then becomes a statement about confidence and about the quality of the data behind each idea. A thesis resting on one quarter of results deserves less weight than one supported by several years of consistent margins.",
      "Stockscene's portfolio tools are built for exactly this: describing exposure clearly rather than promising an outcome."
    ],
    "bodyAr": [
      "المحفظة المبنية على أفضل عشر أفكار لديك غالباً ما تكون رهاناً على موضوعين أو ثلاثة ترتدي عشرة أسماء مختلفة. فالبنوك والعقارات والصناعة كثيراً ما تتحرك بدافع المتغير الأساسي نفسه، ما يعني أن التنويع الشكلي قد يخفي تركيزاً حقيقياً.",
      "الفحص الأكثر صدقاً هو تجميع المراكز حسب ما قد يضرّها، لا حسب قطاعها المعلن. فالحساسية لأسعار الفائدة، والانكشاف على العملة، وتكلفة مدخلات السلع، كلها عوامل تعبر حدود التصنيفات القطاعية.",
      "وعندها يصبح حجم المركز تعبيراً عن مستوى الثقة وعن جودة البيانات خلف كل فكرة. فالأطروحة القائمة على نتائج ربع واحد تستحق وزناً أقل من أطروحة تسندها هوامش ثابتة على مدى سنوات.",
      "وأدوات المحفظة في Stockscene مصممة لهذا الغرض تحديداً: وصف الانكشاف بوضوح بدلاً من الوعد بنتيجة."
    ],
    "category": "strategy",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-08-14",
    "readMinutes": 5
  },
  {
    "slug": "valuation-multiples-across-markets",
    "title": "Why valuation multiples do not travel between markets",
    "titleAr": "لماذا لا تصلح مضاعفات التقييم للمقارنة بين الأسواق",
    "excerpt": "A P/E of 7 in one exchange and 25 in another can describe companies with identical economics. Discount rates explain most of the gap.",
    "excerptAr": "مضاعف ربحية عند 7 في بورصة و25 في أخرى قد يصف شركتين باقتصاديات متطابقة، ومعدلات الخصم تفسر معظم الفارق.",
    "body": [
      "Comparing multiples across exchanges without adjusting for the cost of capital is one of the most common analytical errors. A higher local risk-free rate mechanically compresses what investors will pay for the same stream of earnings.",
      "Currency matters just as much. Earnings generated in a depreciating currency are worth less to a foreign allocator even when the operating business is improving, which is why export-linked names often carry a different multiple from purely domestic ones.",
      "The workable approach is relative: compare a company to its own history and to its domestic peer group first, then use cross-market comparison only to frame the question, never to answer it.",
      "This is also why Stockscene keeps sector medians visible next to every company metric — context is the point."
    ],
    "bodyAr": [
      "مقارنة المضاعفات بين البورصات دون تعديل لتكلفة رأس المال من أكثر الأخطاء التحليلية شيوعاً، فارتفاع العائد الخالي من المخاطر محلياً يضغط تلقائياً على ما يقبل المستثمرون دفعه مقابل التدفق نفسه من الأرباح.",
      "والعملة لا تقل أهمية، فالأرباح المحققة بعملة تتراجع قيمتها تساوي أقل بالنسبة للمستثمر الأجنبي حتى لو كان النشاط التشغيلي يتحسن، ولهذا تحمل الشركات المرتبطة بالتصدير مضاعفاً مختلفاً عن الشركات المحلية البحتة.",
      "المنهج العملي هو المقارنة النسبية: قارن الشركة بتاريخها أولاً ثم بمجموعة نظرائها المحليين، واستخدم المقارنة بين الأسواق لتأطير السؤال فقط، لا للإجابة عنه.",
      "ولهذا السبب تحديداً تُبقي Stockscene وسيط القطاع ظاهراً بجوار كل مؤشر للشركة، فالسياق هو جوهر الأمر."
    ],
    "category": "markets",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-07-30",
    "readMinutes": 6
  },
  {
    "slug": "what-a-screener-cannot-tell-you",
    "title": "What a screener cannot tell you",
    "titleAr": "ما الذي لا يستطيع الفاحص إخبارك به",
    "excerpt": "Screens are excellent at narrowing a universe and terrible at judging a business. Knowing the boundary keeps the tool honest.",
    "excerptAr": "أدوات الفحص ممتازة في تضييق نطاق البحث وسيئة في الحكم على جودة النشاط، ومعرفة هذا الحد هو ما يبقي الأداة نزيهة.",
    "body": [
      "A screen returns companies that satisfy numeric conditions at a point in time. It cannot see a pending regulatory change, a concentrated customer base, a related-party transaction, or a management team that has already signalled a strategy shift.",
      "This is why a low-multiple, high-yield result deserves more scepticism, not less. Cheapness is often the market pricing something the screen cannot express.",
      "Use screens to generate a shortlist, then read the disclosures and the multi-year statements before forming any view. The screen is the first ten percent of the work.",
      "Every result shown in Stockscene's screener is labelled as matching selected criteria — not as a recommendation, and never as advice."
    ],
    "bodyAr": [
      "الفاحص يعيد الشركات التي تحقق شروطاً رقمية في لحظة زمنية محددة، لكنه لا يرى تغييراً تنظيمياً وشيكاً، ولا قاعدة عملاء مركزة، ولا معاملة مع طرف ذي علاقة، ولا إدارة أعلنت بالفعل عن تحول في الاستراتيجية.",
      "ولهذا فإن النتيجة ذات المضاعف المنخفض والعائد المرتفع تستحق قدراً أكبر من الشك لا أقل، فالرخص كثيراً ما يكون تسعيراً من السوق لشيء لا يستطيع الفاحص التعبير عنه.",
      "استخدم الفحص لتوليد قائمة مختصرة، ثم اقرأ الإفصاحات والقوائم المالية لعدة سنوات قبل تكوين أي رأي. الفحص هو أول عشرة بالمئة من العمل فقط.",
      "وكل نتيجة تظهر في فاحص Stockscene موسومة بأنها متوافقة مع المعايير المختارة، لا بأنها توصية، وليست نصيحة بأي حال."
    ],
    "category": "strategy",
    "author": "Stockscene Research",
    "authorAr": "فريق أبحاث Stockscene",
    "date": "2026-07-12",
    "readMinutes": 4
  }
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2)
}
