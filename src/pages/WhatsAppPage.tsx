import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Camera,
  CheckCheck,
  EllipsisVertical,
  Lock,
  MessageSquarePlus,
  Paperclip,
  Phone,
  Pin,
  Search,
  Send,
  Smile,
  Video,
} from 'lucide-react'
import { generateAgentReply } from '@/lib/agent-engine'
import { COMPANIES } from '@/data/market'
import { useThemeLang } from '@/lib/theme-lang'

interface WaMessage {
  id: string
  from: 'them' | 'me'
  text: string
  time: string
}

interface WaChat {
  id: string
  isAgent?: boolean
  pinned?: boolean
  nameEn: string
  nameAr: string
  avatarBg: string
  initials: string
  time: string
  unread: number
  online?: boolean
  messages: WaMessage[]
}

const comi = COMPANIES.find((company) => company.ticker === 'COMI')
if (!comi) throw new Error('COMI quote is unavailable for the WhatsApp briefing')
const comiPrice = comi.price.toFixed(2)

const INITIAL_CHATS: WaChat[] = [
  {
    id: 'stockscene-agent',
    isAgent: true,
    pinned: true,
    nameEn: 'Stockscene AI Agent',
    nameAr: 'وكيل Stockscene الذكي',
    avatarBg: 'bg-[#D4AF37] text-[#0B1120]',
    initials: 'S',
    time: '08:45 AM',
    unread: 1,
    online: true,
    messages: [
      {
        id: 'm-1',
        from: 'them',
        time: '08:45',
        text: `صباح الخير! إليك الإحاطة الاستباقية قبل افتتاح جلسة البورصة المصرية (EGX):

• البنك التجاري الدولي (COMI): نمو قوي في صافي الربح مع تحسن هوامش الفائدة (NIM) عند سعر ${comiPrice} جنيه.
• أوراسكوم كونستراكشون (ORAS): إضافة عقود جديدة بمراكز البيانات والطاقة بقيمة 580 مليون دولار (تحوط دولاري قوي).
• طلعت مصطفى (TMGH): مبيعات تعاقدية قياسية بمشروع بنان وساوث ميد تدعم التدفقات الدولارية.

اسألني أي سؤال عن الأسهم الـ 13 أو اضغط على أي سؤال بالأسفل 👇`,
      },
    ],
  },
  {
    id: 'ahmed-mahmoud',
    nameEn: 'Ahmed Mahmoud',
    nameAr: 'أحمد محمود',
    avatarBg: 'bg-sky-600 text-white',
    initials: 'AM',
    time: '08:12 AM',
    unread: 0,
    messages: [
      {
        id: 'a-1',
        from: 'them',
        time: '08:12',
        text: 'صباح الفل، هنتقابل في المكتب الساعة 10 بعد بداية الجلسة؟',
      },
      {
        id: 'a-2',
        from: 'me',
        time: '08:15',
        text: 'إن شاء الله، هبص بس على افتتاح EGX 30 وأتحرك.',
      },
    ],
  },
  {
    id: 'sara-ali',
    nameEn: 'Sara Ali',
    nameAr: 'سارة علي',
    avatarBg: 'bg-emerald-600 text-white',
    initials: 'SA',
    time: 'Yesterday',
    unread: 0,
    messages: [
      {
        id: 's-1',
        from: 'them',
        time: '19:40',
        text: 'بعتلك ملف التقرير المالي بتاع الربع التالت، شوفيه لما تفضي.',
      },
    ],
  },
  {
    id: 'brokerage-desk',
    nameEn: 'Cairo Brokerage Desk',
    nameAr: 'مكتب السمسرة - القاهرة',
    avatarBg: 'bg-amber-600 text-white',
    initials: 'CB',
    time: 'Yesterday',
    unread: 0,
    messages: [
      {
        id: 'b-1',
        from: 'them',
        time: '14:35',
        text: 'تم تنفيذ أمر الشراء على سهم COMI بنجاح وإرسال الفاتورة على الإيميل.',
      },
    ],
  },
  {
    id: 'karim-tarek',
    nameEn: 'Karim Tarek',
    nameAr: 'كريم طارق',
    avatarBg: 'bg-indigo-600 text-white',
    initials: 'KT',
    time: 'Yesterday',
    unread: 0,
    messages: [
      {
        id: 'k-1',
        from: 'them',
        time: '11:20',
        text: 'شفت توزيعات أبوقير للأسمدة السنة دي؟',
      },
    ],
  },
  {
    id: 'mariam-hassan',
    nameEn: 'Mariam Hassan',
    nameAr: 'مريم حسن',
    avatarBg: 'bg-rose-600 text-white',
    initials: 'MH',
    time: '28/11/2026',
    unread: 0,
    messages: [
      {
        id: 'mh-1',
        from: 'them',
        time: '16:05',
        text: 'شكراً جداً على المتابعة!',
      },
    ],
  },
  {
    id: 'omar-khaled',
    nameEn: 'Omar Khaled',
    nameAr: 'عمر خالد',
    avatarBg: 'bg-teal-600 text-white',
    initials: 'OK',
    time: '27/11/2026',
    unread: 0,
    messages: [
      {
        id: 'ok-1',
        from: 'them',
        time: '10:02',
        text: 'تمام، نتكلم بليل إن شاء الله.',
      },
    ],
  },
]

const AGENT_ENGLISH_WELCOME = `Good morning! Here is your proactive pre-open briefing for the Egyptian Exchange (EGX):

• Commercial International Bank (COMI): strong quarterly net profit growth with wider NIM at ${comiPrice} EGP.
• Orascom Construction (ORAS): added USD 580M in US data center & renewable contracts (strong USD hedge).
• Talaat Moustafa (TMGH): record presales backlog in Banan & SouthMED supporting hard-currency inflows.

Ask me any question about the 13 EGX stocks or tap a quick question below 👇`

export function WhatsAppPage() {
  const { lang, tr } = useThemeLang()
  const isAr = lang === 'ar'

  const [chats, setChats] = useState<WaChat[]>(() =>
    INITIAL_CHATS.map((c) =>
      c.id === 'stockscene-agent' && !isAr
        ? {
            ...c,
            messages: [{ ...c.messages[0], text: AGENT_ENGLISH_WELCOME }],
          }
        : c
    )
  )
  const [activeChatId, setActiveChatId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'unread'>('all')
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const activeChat = chats.find((c) => c.id === activeChatId) ?? null

  const openChat = (chatId: string) => {
    setActiveChatId(chatId)
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, unread: 0 } : c))
    )
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeChat?.messages.length, typing])

  const nowHHMM = () => {
    const d = new Date()
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || !activeChatId || typing) return
    setInput('')

    const userMsg: WaMessage = {
      id: `u-${Date.now()}`,
      from: 'me',
      text: trimmed,
      time: nowHHMM(),
    }

    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId
          ? { ...c, time: userMsg.time, messages: [...c.messages, userMsg] }
          : c
      )
    )

    if (activeChatId === 'stockscene-agent') {
      setTyping(true)
      await new Promise((r) => setTimeout(r, 650))
      const reply = generateAgentReply(trimmed, tr, 'COMI')
      const botMsg: WaMessage = {
        id: `a-${Date.now()}`,
        from: 'them',
        text: reply.text,
        time: nowHHMM(),
      }
      setChats((prev) =>
        prev.map((c) =>
          c.id === 'stockscene-agent'
            ? { ...c, time: botMsg.time, messages: [...c.messages, botMsg] }
            : c
        )
      )
      setTyping(false)
    }
  }

  const quickQuestions = [
    tr(
      'What are the top 3 stocks that hedge against a weaker pound?',
      'ما أفضل 3 أسهم تحوطاً ضد انخفاض الجنيه؟'
    ),
    tr('Compare COMI and ORAS', 'قارن COMI وORAS'),
    tr('Show revenue growth for TMGH', 'نمو إيرادات TMGH'),
    tr('Dividend history for ABUK', 'سجل توزيعات ABUK'),
    tr('Latest disclosures for COMI', 'أحدث إفصاحات COMI'),
    tr('Are my stocks safe today?', 'هل أسهمي في أمان اليوم؟'),
  ]

  const filteredChats = chats.filter((c) => {
    if (filter === 'unread' && c.unread === 0) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    const lastText = c.messages[c.messages.length - 1]?.text ?? ''
    return `${c.nameEn} ${c.nameAr} ${lastText}`.toLowerCase().includes(q)
  })

  return (
    <div className="flex min-h-screen flex-col bg-[#0B141A] text-[#E9EDEF]">
      {/* Top return bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#111B21] px-4 py-2 text-xs">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-medium text-[#D4AF37] hover:underline"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" />
          {tr('Back to Stockscene', 'العودة إلى Stockscene')}
        </Link>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-[#8696A0]">
          <Lock className="size-3 text-[#25D366]" />
          {tr('WhatsApp Agent Preview', 'معاينة وكيل واتساب التفاعلي')}
        </span>
      </div>

      {/* Main WhatsApp container */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 overflow-hidden border-x border-white/5 bg-[#0B141A]">
        {/* Left pane: Chats List ("من برا") */}
        <aside
          className={`flex w-full flex-col border-e border-white/10 bg-[#111B21] md:w-[380px] md:shrink-0 ${
            activeChat ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* WhatsApp Header */}
          <div className="flex items-center justify-between bg-[#202C33] px-4 py-3">
            <span className="text-lg font-bold tracking-tight text-white">WhatsApp</span>
            <div className="flex items-center gap-4 text-[#AEBAC1]">
              <Camera className="size-5" />
              <MessageSquarePlus className="size-5" />
              <EllipsisVertical className="size-5" />
            </div>
          </div>

          {/* Search & Filters */}
          <div className="space-y-2.5 border-b border-white/10 px-3 py-2.5">
            <div className="relative">
              <Search className="absolute start-3 top-2.5 size-4 text-[#8696A0]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tr('Search or start new chat', 'ابحث أو ابدأ محادثة جديدة')}
                className="h-9 w-full rounded-lg bg-[#202C33] pe-3 ps-9 text-sm text-[#E9EDEF] placeholder:text-[#8696A0] focus:outline-none"
              />
            </div>
            <div className="flex gap-2 text-xs">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-[#00A884]/20 text-[#25D366]'
                    : 'bg-[#202C33] text-[#8696A0] hover:text-white'
                }`}
              >
                {tr('All', 'الكل')}
              </button>
              <button
                type="button"
                onClick={() => setFilter('unread')}
                className={`rounded-full px-3 py-1 font-medium transition-colors ${
                  filter === 'unread'
                    ? 'bg-[#00A884]/20 text-[#25D366]'
                    : 'bg-[#202C33] text-[#8696A0] hover:text-white'
                }`}
              >
                {tr('Unread', 'غير مقروءة')}
              </button>
            </div>
          </div>

          {/* Chat Rows */}
          <div className="flex-1 divide-y divide-white/5 overflow-y-auto">
            {filteredChats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1]
              const isSelected = chat.id === activeChatId
              return (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => openChat(chat.id)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-start transition-colors hover:bg-[#202C33]/70 ${
                    isSelected ? 'bg-[#2A3942]' : ''
                  }`}
                >
                  <div className="relative shrink-0">
                    <div
                      className={`grid size-12 place-items-center rounded-full text-sm font-bold ${chat.avatarBg}`}
                    >
                      {chat.initials}
                    </div>
                    {chat.isAgent && (
                      <span className="absolute bottom-0 end-0 size-3 rounded-full border-2 border-[#111B21] bg-[#25D366]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 truncate text-[15px] font-semibold text-white">
                        {isAr ? chat.nameAr : chat.nameEn}
                        {chat.isAgent && (
                          <span className="rounded bg-[#D4AF37]/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#D4AF37]">
                            AI
                          </span>
                        )}
                      </span>
                      <span
                        dir="ltr"
                        className={`shrink-0 text-[11px] ${
                          chat.unread > 0 ? 'font-semibold text-[#25D366]' : 'text-[#8696A0]'
                        }`}
                      >
                        {chat.time}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="flex min-w-0 items-center gap-1 truncate text-xs text-[#8696A0]">
                        {lastMsg?.from === 'me' && (
                          <CheckCheck className="size-3.5 shrink-0 text-[#53BDEB]" />
                        )}
                        <span className="truncate">{lastMsg?.text}</span>
                      </p>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {chat.pinned && <Pin className="size-3.5 rotate-45 text-[#8696A0]" />}
                        {chat.unread > 0 && (
                          <span className="grid size-5 place-items-center rounded-full bg-[#25D366] text-[11px] font-bold text-[#0B141A]">
                            {chat.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Right pane: Active Chat Conversation */}
        <section
          className={`flex flex-1 flex-col bg-[#0B141A] ${
            activeChat ? 'flex' : 'hidden md:flex'
          }`}
        >
          {activeChat ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center gap-3 border-b border-white/10 bg-[#202C33] px-3 py-2.5 md:px-4">
                <button
                  type="button"
                  onClick={() => setActiveChatId(null)}
                  className="rounded-full p-1.5 text-[#AEBAC1] hover:bg-white/10 md:hidden"
                  aria-label={tr('Back to chats', 'العودة للمحادثات')}
                >
                  <ArrowLeft className="size-5 rtl:rotate-180" />
                </button>

                <div
                  className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${activeChat.avatarBg}`}
                >
                  {activeChat.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-white">
                    {isAr ? activeChat.nameAr : activeChat.nameEn}
                  </div>
                  <div className="truncate text-[11px] text-[#8696A0]">
                    {typing
                      ? tr('typing...', 'يكتب الآن...')
                      : activeChat.isAgent
                        ? tr(
                            'Online · watching EGX & your 13-stock radar 24/7',
                            'متصل الآن · يراقب البورصة المصرية 24/7'
                          )
                        : tr('last seen today at 08:30', 'آخر ظهور اليوم 08:30')}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[#AEBAC1]">
                  <Video className="size-5" />
                  <Phone className="size-4" />
                  <EllipsisVertical className="size-5" />
                </div>
              </div>

              {/* Messages Feed */}
              <div
                className="flex-1 space-y-2.5 overflow-y-auto p-4 md:p-6"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              >
                <div className="mx-auto mb-3 w-fit rounded-lg bg-[#182229] px-3 py-1 text-[11px] text-[#8696A0]">
                  {tr('TODAY', 'اليوم')}
                </div>

                {activeChat.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`max-w-[88%] whitespace-pre-line rounded-xl px-3.5 py-2.5 text-[13.5px] leading-6 shadow-sm sm:max-w-[75%] ${
                      msg.from === 'me'
                        ? 'ms-auto rounded-ee-sm bg-[#005C4B] text-[#E9EDEF]'
                        : 'rounded-es-sm bg-[#202C33] text-[#E9EDEF]'
                    }`}
                  >
                    {msg.text}
                    <div
                      dir="ltr"
                      className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/60"
                    >
                      <span>{msg.time}</span>
                      {msg.from === 'me' && <CheckCheck className="size-3.5 text-[#53BDEB]" />}
                    </div>
                  </div>
                ))}

                {typing && (
                  <div className="w-20 rounded-xl rounded-es-sm bg-[#202C33] px-3.5 py-2.5 text-sm text-[#8696A0]">
                    ● ● ●
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick AI Questions Bar (only in Agent chat) */}
              {activeChat.isAgent && (
                <div className="flex gap-2 overflow-x-auto border-t border-white/10 bg-[#111B21] px-3 py-2">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="shrink-0 rounded-full border border-[#25D366]/40 bg-[#202C33] px-3 py-1.5 text-xs text-[#E9EDEF] transition-colors hover:border-[#25D366] hover:bg-[#005C4B]/40"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* WhatsApp Message Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  void sendMessage(input)
                }}
                className="flex items-center gap-2 bg-[#202C33] px-3 py-2.5"
              >
                <Smile className="hidden size-5 shrink-0 text-[#8696A0] sm:block" />
                <Paperclip className="hidden size-5 shrink-0 text-[#8696A0] sm:block" />
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    activeChat.isAgent
                      ? tr('Ask the Stockscene AI agent...', 'اسأل وكيل Stockscene الذكي...')
                      : tr('Type a message', 'اكتب رسالة')
                  }
                  className="h-10 flex-1 rounded-lg bg-[#2A3942] px-4 text-sm text-white placeholder:text-[#8696A0] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  aria-label={tr('Send', 'إرسال')}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00A884] text-[#0B141A] transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  <Send className="size-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <div className="grid size-16 place-items-center rounded-full bg-[#202C33] text-[#25D366]">
                <Lock className="size-7" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-white">
                {tr('Stockscene on WhatsApp', 'Stockscene على واتساب')}
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#8696A0]">
                {tr(
                  'Select the Stockscene AI Agent chat on the left (1 unread message) to view your proactive EGX briefing and ask questions directly.',
                  'اختر محادثة وكيل Stockscene الذكي من القائمة (لديك رسالة غير مقروءة) لعرض الإحاطة الصباحية وسؤاله مباشرة.'
                )}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
