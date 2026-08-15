"use client"

import {
  ArrowDown, ArrowRight, Bot, CalendarCheck2, Check, CheckCircle2,
  ChevronDown, ChevronLeft, ChevronRight, CircleAlert, Clock3, Menu,
  MessageCircle, MoveRight, RefreshCw, ScanSearch, ShieldCheck,
  Sparkles, UserRound, X, Zap,
} from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { RevealText } from "@/components/reveal-text"

const WHATSAPP_BASE = process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/"
const MAIN_MESSAGE = "Oi! Quero entender como a Secretária Comercial IA pode ajudar minha clínica a conduzir mais conversas do WhatsApp até o agendamento."
const XRAY_MESSAGE = "Oi! Quero fazer um Raio-X do atendimento da minha clínica e entender onde a jornada até o agendamento pode ser melhorada."
const whatsappLink = (message: string) =>
  `${WHATSAPP_BASE}${WHATSAPP_BASE.includes("?") ? "&" : "?"}text=${encodeURIComponent(message)}`

const navigation = [
  ["Como funciona", "#como-funciona"],
  ["Raio-X", "#raio-x"],
  ["Secretária IA", "#secretaria"],
  ["Google Calendar", "#agenda"],
  ["Investimento", "#investimento"],
]

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" className="group inline-flex items-center gap-2" aria-label="SECRETAR.IA — início">
      <span className={`grid size-8 place-items-center rounded-full border ${light ? "border-white/20" : "border-ink/15"}`}>
        <span className="block size-2 rounded-full bg-signal transition-transform duration-300 group-hover:scale-150" />
      </span>
      <span className={`text-[15px] font-semibold tracking-[-0.03em] ${light ? "text-white" : "text-ink"}`}>
        SECRETAR<span className="text-signal">.IA</span>
      </span>
    </a>
  )
}

function ArrowButton({
  children, href, variant = "dark", className = "",
}: {
  children: React.ReactNode
  href: string
  variant?: "dark" | "light" | "outline"
  className?: string
}) {
  const styles = {
    dark: "bg-ink text-white hover:bg-ink/90 border-ink",
    light: "bg-white text-ink hover:bg-mist border-white",
    outline: "bg-transparent text-ink hover:bg-white border-ink/15",
  }
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={`group inline-flex min-h-12 items-center justify-between gap-4 rounded-full border px-5 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <span className={`grid size-7 place-items-center rounded-full ${variant === "dark" ? "bg-white text-ink" : "bg-signal text-ink"}`}>
        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </a>
  )
}

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${dark ? "text-white/50" : "text-ink/45"}`}>
      <span className="size-1.5 rounded-full bg-signal" />{children}
    </div>
  )
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 700ms cubic-bezier(.16,1,.3,1) ${delay}ms, transform 700ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >{children}</div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
    <>
      <div className="relative z-50 bg-signal px-4 py-2 text-center text-[11px] font-semibold text-ink sm:text-xs">
        Secretária Comercial IA + Google Calendar <span className="mx-1 opacity-40">—</span> R$ 1.497 + R$ 799/mês
      </div>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-ink/10 bg-cream/90 backdrop-blur-xl" : "bg-cream"}`}>
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
          <Brand />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} className="text-xs font-medium text-ink/55 transition-colors hover:text-ink">{label}</a>
            ))}
          </nav>
          <a href={whatsappLink(XRAY_MESSAGE)} target="_blank" rel="noreferrer" className="group hidden items-center gap-3 rounded-full bg-ink py-2 pl-4 pr-2 text-xs font-semibold text-white lg:inline-flex">
            Quero meu Raio-X
            <span className="grid size-8 place-items-center rounded-full bg-signal text-ink"><ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
          </a>
          <button onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full border border-ink/10 lg:hidden" aria-label="Abrir menu"><Menu className="size-5" /></button>
        </div>
      </header>
      <div className={`fixed inset-0 z-[80] bg-ink text-white transition-all duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <div className="flex h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between"><Brand light /><button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-white/15" aria-label="Fechar menu"><X className="size-5" /></button></div>
          <nav className="my-auto flex flex-col">
            {navigation.map(([label, href], index) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-white/10 py-5 text-3xl font-light tracking-[-0.04em]">
                {label}<span className="text-xs text-white/30">0{index + 1}</span>
              </a>
            ))}
          </nav>
          <ArrowButton href={whatsappLink(XRAY_MESSAGE)} variant="light" className="w-full">Quero meu Raio-X</ArrowButton>
        </div>
      </div>
    </>
  )
}

const conversation = [
  { from: "patient", text: "Oi, queria saber sobre clareamento." },
  { from: "ai", text: "Oi, Ana! Claro. Você já fez clareamento antes ou seria a primeira vez?" },
  { from: "patient", text: "Primeira vez. Queria entender valores." },
  { from: "ai", text: "A avaliação é o melhor primeiro passo para indicar a opção ideal. Posso verificar os horários desta semana?" },
  { from: "patient", text: "Pode. Melhor à tarde." },
  { from: "ai", text: "Tenho quarta às 15h ou quinta às 16h30. Qual funciona melhor?" },
]

function HeroPhone() {
  const [step, setStep] = useState(0)
  const [booked, setBooked] = useState(false)
  useEffect(() => {
    if (step >= conversation.length - 1) return
    const timer = window.setTimeout(() => setStep(value => value + 1), step === 0 ? 1500 : 1100)
    return () => window.clearTimeout(timer)
  }, [step])
  useEffect(() => {
    if (step < conversation.length - 1) return
    const timer = window.setTimeout(() => setBooked(true), 900)
    return () => window.clearTimeout(timer)
  }, [step])
  const restart = () => { setBooked(false); setStep(0) }
  return (
    <div className="relative mx-auto w-full max-w-[510px]">
      <div className="absolute -left-12 top-20 hidden h-28 w-28 rounded-full border border-ink/10 lg:block" />
      <div className="absolute -right-12 bottom-24 hidden size-24 rounded-full bg-signal lg:block" />
      <div className="relative overflow-hidden rounded-[30px] border border-ink/10 bg-white shadow-[0_40px_100px_rgba(25,34,31,.14)]">
        <div className="flex items-center justify-between border-b border-ink/8 bg-[#f7f8f4] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="relative grid size-10 place-items-center rounded-full bg-ink text-white"><Bot className="size-5" /><span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-signal" /></span>
            <div><div className="text-sm font-semibold">Clínica Sorriso</div><div className="text-[10px] text-ink/45">Secretária Comercial IA • online</div></div>
          </div>
          <button onClick={restart} className="grid size-9 place-items-center rounded-full border border-ink/10 text-ink/50 hover:bg-white hover:text-ink" aria-label="Reiniciar conversa"><RefreshCw className="size-3.5" /></button>
        </div>
        <div className="phone-pattern min-h-[480px] space-y-3 p-5 sm:min-h-[515px] sm:p-6">
          <div className="mx-auto mb-5 w-fit rounded-full bg-white/80 px-3 py-1 text-[9px] font-semibold uppercase tracking-widest text-ink/35 shadow-sm">Hoje</div>
          {conversation.slice(0, step + 1).map((message, index) => (
            <div key={index} className={`message-in flex ${message.from === "patient" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[86%] rounded-2xl px-4 py-3 text-[12px] leading-relaxed shadow-sm sm:text-[13px] ${message.from === "patient" ? "rounded-tl-sm bg-white" : "rounded-tr-sm bg-[#dff8c7]"}`}>
                {message.text}<span className="ml-2 text-[8px] text-ink/35">22:{10 + index}</span>
              </div>
            </div>
          ))}
          {step < conversation.length - 1 && <div className="flex justify-end"><div className="flex gap-1 rounded-full bg-[#dff8c7] px-4 py-3">{[0,1,2].map(dot => <span key={dot} className="typing-dot size-1.5 rounded-full bg-ink/35" style={{ animationDelay: `${dot * 140}ms` }} />)}</div></div>}
        </div>
      </div>
      <div className={`absolute -bottom-10 left-3 right-3 rounded-2xl border border-ink/10 bg-white p-4 shadow-[0_24px_60px_rgba(25,34,31,.16)] transition-all duration-700 sm:left-auto sm:right-[-36px] sm:w-[285px] ${booked ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-signal"><CalendarCheck2 className="size-5" /></span>
          <div><div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink/40"><CheckCircle2 className="size-3 text-emerald-600" /> Google Calendar</div><div className="text-sm font-semibold">Avaliação confirmada</div><div className="mt-1 text-[11px] text-ink/50">Quarta-feira • 15:00</div></div>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-ink/8 bg-cream">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative mx-auto grid min-h-[calc(100svh-105px)] max-w-[1440px] items-center gap-14 px-5 py-16 md:px-10 lg:grid-cols-[.92fr_1.08fr] lg:py-12">
        <div className="max-w-[760px]">
          <Reveal><div className="mb-7 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.13em] text-ink/55 backdrop-blur"><span className="flex size-5 items-center justify-center rounded-full bg-signal"><Zap className="size-3" /></span>WhatsApp → conversa → consulta</div></Reveal>
          <h1 className="max-w-[760px] text-[clamp(3.25rem,7.4vw,7.3rem)] font-light leading-[.9] tracking-[-.07em] text-ink">
            <span className="word-reveal inline-block">Mais conversas.</span><br />
            <span className="word-reveal inline-block" style={{ animationDelay: "450ms" }}>Mais consultas</span><br />
            <span className="word-reveal inline-block font-semibold text-emerald" style={{ animationDelay: "600ms" }}>agendadas.</span>
          </h1>
          <Reveal delay={250} className="mt-8 max-w-[650px]"><p className="text-base leading-relaxed text-ink/58 md:text-lg">Sua clínica já gera interesse. A <strong className="font-semibold text-ink">Secretária Comercial IA</strong> atende, entende, conduz, faz follow-up e agenda direto no Google Calendar — no momento certo da conversa.</p></Reveal>
          <Reveal delay={400} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ArrowButton href={whatsappLink(MAIN_MESSAGE)}>Quero agendar mais consultas</ArrowButton>
            <a href="#como-funciona" className="group inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-ink/55 hover:text-ink">Entenda como funciona <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-1" /></a>
          </Reveal>
          <Reveal delay={520} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-medium text-ink/45">
            <span className="inline-flex items-center gap-2"><MessageCircle className="size-3.5 text-emerald" />WhatsApp</span>
            <span className="inline-flex items-center gap-2"><CalendarCheck2 className="size-3.5 text-emerald" />Google Calendar</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="size-3.5 text-emerald" />Implantação completa</span>
          </Reveal>
        </div>
        <Reveal delay={350} className="relative pb-12 lg:pb-0">
          <div className="relative min-h-[580px] overflow-hidden rounded-[34px] border border-ink/10 bg-emerald shadow-[0_40px_100px_rgba(25,34,31,.16)] sm:min-h-[680px]">
            <Image
              src="/images/secretar-hero-v2.webp"
              alt="Paciente usando o WhatsApp na recepção de uma clínica"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover object-[64%_center] transition-transform duration-[1800ms] hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(13,91,70,.9)_100%)]" />
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-white/85 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.12em] text-ink backdrop-blur-xl">
              <span className="size-2 animate-pulse rounded-full bg-signal shadow-[0_0_0_4px_rgba(184,255,98,.22)]" />
              Jornada acontecendo agora
            </div>
            <div className="absolute bottom-5 right-5 max-w-[245px] rounded-2xl border border-white/15 bg-ink/75 p-4 text-white backdrop-blur-xl">
              <div className="text-[9px] font-semibold uppercase tracking-[.16em] text-signal">O resultado visual</div>
              <p className="mt-2 text-sm font-light leading-snug">O paciente não vê tecnologia. Vê o próximo passo ficando fácil.</p>
            </div>
          </div>
          <div className="relative -mt-24 mx-3 sm:-mt-36 sm:mr-auto sm:w-[78%] lg:absolute lg:-bottom-12 lg:-left-14 lg:mt-0 lg:w-[72%]">
            <div className="origin-bottom-left scale-[.86] sm:scale-90 lg:scale-[.78]"><HeroPhone /></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const failureMoments = [
  { title: "Resposta sem direção", detail: "A dúvida foi respondida, mas nenhum próximo passo foi proposto.", icon: MessageCircle },
  { title: "Intenção ignorada", detail: "O paciente demonstrou interesse e a conversa perdeu força.", icon: CircleAlert },
  { title: "Follow-up esquecido", detail: "Ele parou de responder. Ninguém retomou no momento certo.", icon: Clock3 },
  { title: "Agenda distante", detail: "Estava pronto para marcar, mas o processo virou outra tarefa manual.", icon: CalendarCheck2 },
]

function ProblemSection() {
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>O problema real</Eyebrow>
            <RevealText className="max-w-xl text-4xl font-light leading-[1.02] tracking-[-.055em] text-ink sm:text-5xl md:text-6xl">{"Mais leads não resolvem um funil que não chega à agenda."}</RevealText>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-ink/50 md:text-base">O lead já chegou. A fricção aparece depois: na passagem entre curiosidade, intenção e um horário realmente marcado.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {failureMoments.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <article className="group flex min-h-[235px] flex-col justify-between rounded-[24px] border border-ink/8 bg-mist p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:bg-cream sm:p-8">
                  <div className="flex items-start justify-between"><span className="grid size-11 place-items-center rounded-2xl bg-white shadow-sm"><item.icon className="size-5" /></span><span className="text-xs font-medium text-ink/25">0{index + 1}</span></div>
                  <div><h3 className="text-xl font-medium tracking-[-.035em]">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-ink/48">{item.detail}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const journey = ["Novo contato", "Entendimento", "Dúvidas", "Qualificação", "Condução", "Follow-up", "Agendamento"]
const journeyDetails = [
  "O paciente inicia a conversa no canal que já usa todos os dias.",
  "A Secretária entende o que ele procura antes de oferecer uma resposta pronta.",
  "As informações aprovadas pela clínica ajudam a remover atritos e inseguranças.",
  "Intenção, necessidade e contexto são organizados para orientar o próximo passo.",
  "A conversa recebe direção clara: avaliação, consulta ou atendimento humano.",
  "Oportunidades sem resposta são retomadas dentro das regras configuradas.",
  "A disponibilidade é consultada e o compromisso entra no Google Calendar.",
]

function JourneySection() {
  const [active, setActive] = useState(0)
  return (
    <section id="como-funciona" className="overflow-hidden bg-ink px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><Eyebrow dark>A grande tese</Eyebrow><RevealText className="text-4xl font-light leading-[1.02] tracking-[-.055em] sm:text-5xl md:text-6xl">{"Responder WhatsApp não é o objetivo."}</RevealText></div>
          <Reveal><p className="max-w-xl text-lg leading-relaxed text-white/52 md:text-xl">Colocar a próxima consulta na agenda é. Uma conversa simpática só ganha valor comercial quando faz a jornada avançar.</p></Reveal>
        </div>
        <div className="mt-16 rounded-[30px] border border-white/10 bg-white/[.035] p-4 md:p-8">
          <div className="relative hidden grid-cols-7 md:grid">
            <div className="absolute left-[7%] right-[7%] top-[25px] h-px bg-white/10" />
            <div className="absolute left-[7%] top-[25px] h-px bg-signal transition-all duration-700" style={{ width: `${active * 14.25}%` }} />
            {journey.map((label, index) => (
              <button key={label} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} className="relative z-10 flex flex-col items-center gap-4 text-center">
                <span className={`grid size-[50px] place-items-center rounded-full border text-xs font-semibold transition-all duration-300 ${index <= active ? "border-signal bg-signal text-ink" : "border-white/15 bg-ink text-white/35"}`}>{index + 1}</span>
                <span className={`text-xs transition-colors ${index === active ? "text-white" : "text-white/35"}`}>{label}</span>
              </button>
            ))}
          </div>
          <div className="space-y-2 md:hidden">
            {journey.map((label, index) => (
              <button key={label} onClick={() => setActive(index)} className={`flex w-full items-center gap-4 rounded-2xl p-3 text-left transition-colors ${index === active ? "bg-white/10" : ""}`}>
                <span className={`grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${index <= active ? "bg-signal text-ink" : "border border-white/15 text-white/35"}`}>{index + 1}</span>
                <span className={index === active ? "text-white" : "text-white/40"}>{label}</span>
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-[1fr_auto] md:items-center">
            <div><div className="text-xs font-semibold uppercase tracking-widest text-signal">Etapa {active + 1}</div><div className="mt-2 text-2xl font-light tracking-[-.035em]">{journey[active]}</div></div>
            <div className="max-w-xl text-sm leading-relaxed text-white/45">{journeyDetails[active]}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

const auditSteps = [
  "Iniciando jornada como paciente oculto…",
  "Analisando clareza e descoberta da necessidade…",
  "Localizando sinais de intenção comercial…",
  "Verificando condução, follow-up e agendamento…",
]

function XRayDemo() {
  const [state, setState] = useState<"idle" | "running" | "done">("idle")
  const [progress, setProgress] = useState(0)
  const start = useCallback(() => { setState("running"); setProgress(0) }, [])
  useEffect(() => {
    if (state !== "running") return
    const timer = window.setInterval(() => {
      setProgress(value => {
        const next = value + 1
        if (next >= 100) {
          window.clearInterval(timer)
          window.setTimeout(() => setState("done"), 350)
          return 100
        }
        return next
      })
    }, 28)
    return () => window.clearInterval(timer)
  }, [state])
  const currentStep = Math.min(auditSteps.length - 1, Math.floor(progress / 25))
  return (
    <div className="overflow-hidden rounded-[28px] border border-ink/10 bg-white shadow-[0_30px_80px_rgba(25,34,31,.09)]">
      <div className="flex items-center justify-between border-b border-ink/8 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-xl bg-ink text-signal"><ScanSearch className="size-4" /></span><div><div className="text-sm font-semibold">LEONA</div><div className="text-[9px] uppercase tracking-[.16em] text-ink/35">Raio-X comercial</div></div></div>
        <span className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider ${state === "done" ? "bg-signal text-ink" : "bg-mist text-ink/40"}`}><span className={`size-1.5 rounded-full ${state === "running" ? "animate-pulse bg-amber-500" : state === "done" ? "bg-emerald-700" : "bg-ink/25"}`} />{state === "idle" ? "Pronta" : state === "running" ? "Analisando" : "Concluído"}</span>
      </div>
      <div className="min-h-[490px] p-5 sm:p-7">
        {state === "idle" && (
          <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
            <span className="relative grid size-24 place-items-center rounded-full border border-ink/10 bg-mist"><span className="absolute inset-3 animate-[spin_8s_linear_infinite] rounded-full border border-dashed border-emerald/35" /><ScanSearch className="size-8 text-emerald" /></span>
            <h3 className="mt-7 text-2xl font-medium tracking-[-.04em]">Veja a jornada como paciente.</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/48">Simule como a Leona encontra atritos, intenção e oportunidades dentro de uma conversa real.</p>
            <button onClick={start} className="mt-7 inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5">Iniciar demonstração <Sparkles className="size-4 text-signal" /></button>
          </div>
        )}
        {state === "running" && (
          <div className="flex min-h-[430px] flex-col justify-center">
            <div className="flex items-end justify-between"><span className="text-xs font-semibold uppercase tracking-widest text-ink/35">Auditando conversa</span><span className="text-4xl font-light tracking-[-.06em]">{progress}%</span></div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full rounded-full bg-signal transition-[width]" style={{ width: `${progress}%` }} /></div>
            <div className="mt-8 space-y-3">{auditSteps.map((step, index) => (
              <div key={step} className={`flex items-center gap-3 rounded-2xl border p-4 transition-all ${index < currentStep ? "border-emerald/10 bg-[#f1f9e9]" : index === currentStep ? "border-ink/10 bg-white shadow-sm" : "border-transparent bg-mist/60 text-ink/30"}`}>
                <span className={`grid size-7 place-items-center rounded-full ${index < currentStep ? "bg-signal" : "bg-white"}`}>{index < currentStep ? <Check className="size-3.5" /> : <span className="text-[10px] font-semibold">{index + 1}</span>}</span>
                <span className="text-xs font-medium">{step}</span>
              </div>
            ))}</div>
          </div>
        )}
        {state === "done" && (
          <div className="result-in">
            <div className="mb-5 flex items-end justify-between"><div><div className="text-[10px] font-semibold uppercase tracking-widest text-emerald">Diagnóstico pronto</div><h3 className="mt-1 text-2xl font-medium tracking-[-.04em]">Jornada analisada</h3></div><button onClick={start} className="grid size-10 place-items-center rounded-full border border-ink/10 hover:bg-mist" aria-label="Repetir"><RefreshCw className="size-4" /></button></div>
            <div className="rounded-2xl bg-ink p-5 text-white"><div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-white/40"><span>Momento decisivo</span><CircleAlert className="size-4 text-signal" /></div><blockquote className="text-lg font-light leading-snug">“Gostei. Como faço para marcar uma avaliação?”</blockquote></div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">{[
              ["O que funcionou", "Interesse identificado", "good"],
              ["Onde houve atrito", "Próximo passo indefinido", "warn"],
              ["Sinal de intenção", "Pedido explícito de agenda", "good"],
              ["Oportunidade", "Oferecer dois horários", "good"],
            ].map(([title, detail, type]) => (
              <div key={title} className="rounded-2xl border border-ink/8 p-4"><div className={`mb-2 size-2 rounded-full ${type === "warn" ? "bg-amber-400" : "bg-signal"}`} /><div className="text-[9px] font-semibold uppercase tracking-wider text-ink/35">{title}</div><div className="mt-1 text-xs font-medium">{detail}</div></div>
            ))}</div>
          </div>
        )}
      </div>
    </div>
  )
}

function XRaySection() {
  const bullets = [
    [CheckCircle2, "O que funcionou", "Pontos fortes que merecem ser mantidos."],
    [CircleAlert, "Onde houve atrito", "Momentos que dificultaram o avanço."],
    [ScanSearch, "Sinais de intenção", "Trechos em que o paciente quis avançar."],
    [MoveRight, "Oportunidades práticas", "Mudanças para conduzir com consistência."],
  ] as const
  return (
    <section id="raio-x" className="bg-cream px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-end lg:gap-20">
          <div>
          <Eyebrow>Diagnosticar antes de automatizar</Eyebrow>
          <RevealText className="text-4xl font-light leading-[1.02] tracking-[-.055em] text-ink sm:text-5xl md:text-6xl">{"Veja sua clínica pelos olhos de quem está tentando agendar."}</RevealText>
          </div>
          <div>
            <Reveal><p className="max-w-xl text-base leading-relaxed text-ink/52">A Leona percorre uma jornada real pelo WhatsApp como potencial paciente. Ela não mede simpatia: encontra o ponto exato em que a intenção perdeu força.</p></Reveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">{bullets.map(([Icon, title, description], index) => (
              <Reveal key={title} delay={index * 80} className="flex gap-3"><span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border border-ink/8 bg-white"><Icon className="size-4 text-emerald" /></span><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-relaxed text-ink/45">{description}</p></div></Reveal>
            ))}</div>
          </div>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-[.78fr_1.22fr]">
          <Reveal className="relative min-h-[460px] overflow-hidden rounded-[28px] bg-emerald lg:min-h-[570px]">
            <Image
              src="/images/secretar-audit-v2.webp"
              alt="Representação visual da Leona analisando uma conversa até o calendário"
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="object-cover object-center transition-transform duration-[1600ms] hover:scale-105"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(13,50,41,.92)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/15 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.14em] backdrop-blur"><span className="size-1.5 rounded-full bg-signal" />Intenção detectada</div>
              <h3 className="max-w-md text-3xl font-light leading-[1.02] tracking-[-.045em]">A conversa deixa rastros. A Leona encontra o ponto decisivo.</h3>
            </div>
          </Reveal>
          <Reveal delay={150}><XRayDemo /></Reveal>
        </div>
        <Reveal className="mt-9 flex justify-center"><ArrowButton href={whatsappLink(XRAY_MESSAGE)}>Quero analisar meu atendimento</ArrowButton></Reveal>
      </div>
    </section>
  )
}

const capabilities = [
  ["Atender", "Recebe novos contatos sem depender da disponibilidade imediata da equipe.", MessageCircle],
  ["Entender", "Identifica interesse, contexto e informações necessárias.", ScanSearch],
  ["Orientar", "Responde com informações, regras e limites aprovados pela clínica.", ShieldCheck],
  ["Qualificar", "Organiza intenção e necessidade antes de oferecer o próximo passo.", UserRound],
  ["Conduzir", "Mantém a conversa avançando para avaliação ou consulta.", MoveRight],
  ["Retomar", "Executa follow-ups configurados quando a oportunidade silencia.", RefreshCw],
  ["Agendar", "Consulta disponibilidade e reserva o horário no Google Calendar.", CalendarCheck2],
] as const

function ProductSection() {
  const [active, setActive] = useState(0)
  return (
    <section id="secretaria" className="bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div><Eyebrow>Secretária Comercial IA</Eyebrow><RevealText className="text-4xl font-light leading-[1.02] tracking-[-.055em] text-ink sm:text-5xl md:text-6xl">{"Não é uma IA que responde. É uma operação que conduz."}</RevealText></div>
          <Reveal><p className="max-w-xl text-base leading-relaxed text-ink/50">Configurada para a rotina comercial da sua clínica, ela trabalha da primeira mensagem ao horário reservado — respeitando quando a conversa precisa passar para uma pessoa.</p></Reveal>
        </div>
        <div className="mt-16 grid overflow-hidden rounded-[30px] border border-ink/10 lg:grid-cols-[.84fr_1.16fr]">
          <div className="bg-mist p-3 sm:p-5">
            {capabilities.map(([title, , Icon], index) => (
              <button key={title} onClick={() => setActive(index)} onMouseEnter={() => setActive(index)} className={`group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-all ${active === index ? "bg-white shadow-sm" : "hover:bg-white/55"}`}>
                <span className="flex items-center gap-3"><span className={`grid size-9 place-items-center rounded-xl ${active === index ? "bg-signal text-ink" : "bg-white text-ink/40"}`}><Icon className="size-4" /></span><span className={`text-sm font-semibold ${active === index ? "text-ink" : "text-ink/45"}`}>{title}</span></span>
                <ArrowRight className={`size-4 transition-all ${active === index ? "translate-x-0 text-ink" : "-translate-x-2 text-transparent"}`} />
              </button>
            ))}
          </div>
          <div className="relative flex min-h-[430px] flex-col justify-between overflow-hidden bg-ink p-7 text-white sm:p-10 lg:min-h-[560px] lg:p-14">
            <div className="orbit absolute -right-28 -top-28 size-[380px] rounded-full border border-white/10"><div className="absolute inset-12 rounded-full border border-white/10" /><div className="absolute inset-24 rounded-full border border-signal/30" /></div>
            <div className="relative"><div className="text-xs font-semibold uppercase tracking-[.18em] text-signal">0{active + 1} / 07</div><div className="mt-6 text-[clamp(3rem,7vw,6rem)] font-light leading-none tracking-[-.065em]">{capabilities[active][0]}<span className="text-signal">.</span></div><p className="mt-6 max-w-md text-base leading-relaxed text-white/50">{capabilities[active][1]}</p></div>
            <div className="relative rounded-2xl border border-white/10 bg-white/[.05] p-5 backdrop-blur"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-signal text-ink"><Bot className="size-5" /></span><div><div className="text-sm font-medium">Execução consistente</div><div className="mt-0.5 text-[10px] text-white/35">Dentro das regras configuradas</div></div></div></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BeforeAfter() {
  const [mode, setMode] = useState<"reply" | "guide">("guide")
  return (
    <section className="border-y border-ink/8 bg-cream px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1100px]">
        <div className="text-center"><Eyebrow>A diferença está na condução</Eyebrow><RevealText className="mx-auto max-w-3xl text-4xl font-light leading-[1.02] tracking-[-.055em] sm:text-5xl md:text-6xl">{"A mesma pergunta. Dois finais possíveis."}</RevealText></div>
        <div className="mx-auto mt-12 flex w-fit rounded-full border border-ink/10 bg-white p-1.5">
          <button onClick={() => setMode("reply")} className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${mode === "reply" ? "bg-ink text-white" : "text-ink/40"}`}>Apenas responder</button>
          <button onClick={() => setMode("guide")} className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${mode === "guide" ? "bg-ink text-white" : "text-ink/40"}`}>Responder e conduzir</button>
        </div>
        <div className="relative mx-auto mt-8 max-w-[720px] overflow-hidden rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_24px_70px_rgba(25,34,31,.08)] sm:p-8">
          <div className="flex items-center gap-3 border-b border-ink/8 pb-5"><span className="grid size-10 place-items-center rounded-full bg-emerald text-white"><MessageCircle className="size-5" /></span><div><div className="text-sm font-semibold">Atendimento da clínica</div><div className="text-[10px] text-ink/35">online agora</div></div></div>
          <div className="phone-pattern -mx-5 -mb-5 min-h-[320px] space-y-4 p-6 sm:-mx-8 sm:-mb-8 sm:p-8">
            <div className="message-in w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm shadow-sm">Vocês fazem avaliação?</div>
            <div key={mode} className={`message-in ml-auto max-w-[88%] rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed shadow-sm ${mode === "guide" ? "bg-[#dff8c7]" : "bg-white"}`}>{mode === "reply" ? "Sim." : "Sim. Posso te explicar rapidamente como funciona e verificar os horários disponíveis. Você está buscando atendimento para quando?"}</div>
            <div className={`transition-all duration-500 ${mode === "guide" ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}><div className="ml-auto mt-3 flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2 text-[10px] font-semibold text-white"><CheckCircle2 className="size-3.5 text-signal" /> A jornada continua</div></div>
          </div>
        </div>
      </div>
    </section>
  )
}

const calendarDays = [
  { week: "TER", day: 18 }, { week: "QUA", day: 19 },
  { week: "QUI", day: 20 }, { week: "SEX", day: 21 },
]
const slots = ["09:00", "10:30", "14:00", "15:30", "16:30", "18:00"]

function CalendarDemo() {
  const [day, setDay] = useState(19)
  const [time, setTime] = useState("15:30")
  const [confirmed, setConfirmed] = useState(false)
  useEffect(() => setConfirmed(false), [day, time])
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white text-ink shadow-[0_40px_100px_rgba(0,0,0,.22)]">
      <div className="flex items-center justify-between border-b border-ink/8 p-5 sm:px-7">
        <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#4285F4] text-white"><CalendarCheck2 className="size-5" /></span><div><div className="text-sm font-semibold">Google Calendar</div><div className="text-[10px] text-ink/35">Disponibilidade em tempo real</div></div></div>
        <div className="flex gap-2"><button className="grid size-8 place-items-center rounded-full border border-ink/8" aria-label="Semana anterior"><ChevronLeft className="size-3.5" /></button><button className="grid size-8 place-items-center rounded-full border border-ink/8" aria-label="Próxima semana"><ChevronRight className="size-3.5" /></button></div>
      </div>
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-center justify-between"><div><div className="text-[10px] font-semibold uppercase tracking-wider text-ink/35">Agosto de 2026</div><div className="mt-1 text-lg font-semibold tracking-[-.03em]">Escolha um horário</div></div><span className="rounded-full bg-[#e8f1ff] px-3 py-1 text-[9px] font-semibold text-[#2768cf]">6 horários</span></div>
        <div className="grid grid-cols-4 gap-2">{calendarDays.map(item => <button key={item.day} onClick={() => setDay(item.day)} className={`rounded-2xl border px-2 py-3 text-center transition-all ${day === item.day ? "border-ink bg-ink text-white" : "border-ink/8 hover:border-ink/25"}`}><span className="block text-[9px] font-semibold tracking-wider opacity-45">{item.week}</span><span className="mt-1 block text-lg font-semibold">{item.day}</span></button>)}</div>
        <div className="mt-5 grid grid-cols-3 gap-2">{slots.map(slot => <button key={slot} onClick={() => setTime(slot)} className={`rounded-xl border px-2 py-3 text-xs font-semibold transition-all ${time === slot ? "border-signal bg-signal" : "border-ink/8 hover:border-ink/25"}`}>{slot}</button>)}</div>
        <button onClick={() => setConfirmed(true)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-4 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"><CalendarCheck2 className="size-4 text-signal" /> Confirmar avaliação</button>
        <div className={`grid transition-all duration-500 ${confirmed ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden"><div className="flex items-center gap-3 rounded-2xl bg-[#eff9e8] p-4"><span className="grid size-9 place-items-center rounded-full bg-signal"><Check className="size-4" /></span><div><div className="text-xs font-semibold">Consulta adicionada à agenda</div><div className="mt-0.5 text-[10px] text-ink/45">{day} de agosto, às {time}</div></div></div></div></div>
      </div>
    </div>
  )
}

function CalendarSection() {
  return (
    <section id="agenda" className="overflow-hidden bg-emerald px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-20">
        <div>
          <Eyebrow dark>Google Calendar nativo</Eyebrow>
          <RevealText className="text-4xl font-light leading-[1.02] tracking-[-.055em] sm:text-5xl md:text-6xl">{"Quando o paciente estiver pronto, a conversa termina com um horário marcado."}</RevealText>
          <Reveal className="mt-7"><p className="max-w-lg text-base leading-relaxed text-white/55">Sem transformar o agendamento em mais uma tarefa manual no meio da conversa. A Secretária consulta, oferece, cria, reage e confirma dentro das regras da clínica.</p></Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">{["Consultar horários", "Apresentar opções", "Criar agendamentos", "Reagendar e cancelar", "Confirmar compromissos", "Encaminhar para humano"].map((item, index) => <Reveal key={item} delay={index * 60} className="flex items-center gap-2 text-sm text-white/70"><span className="grid size-6 place-items-center rounded-full bg-signal text-ink"><Check className="size-3" /></span>{item}</Reveal>)}</div>
        </div>
        <Reveal delay={150}><CalendarDemo /></Reveal>
      </div>
    </section>
  )
}

function HumanSection() {
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="relative min-h-[650px] overflow-hidden rounded-[34px] bg-ink lg:min-h-[720px]">
          <Image
            src="/images/secretar-team-v2.webp"
            alt="Recepcionista de clínica trabalhando enquanto a equipe cuida do relacionamento com o paciente"
            fill
            sizes="(max-width: 1280px) 100vw, 1240px"
            className="object-cover object-[52%_center] transition-transform duration-[1800ms] hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(25,34,31,.94)_0%,rgba(25,34,31,.70)_36%,transparent_72%)]" />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,rgba(25,34,31,.78),transparent)] lg:hidden" />

          <div className="relative flex min-h-[650px] max-w-[610px] flex-col justify-between p-7 text-white sm:p-10 lg:min-h-[720px] lg:p-14">
            <div>
              <Eyebrow dark>IA + equipe, no ponto certo</Eyebrow>
              <RevealText className="text-4xl font-light leading-[1.01] tracking-[-.055em] sm:text-5xl md:text-6xl">{"Não é sobre substituir sua recepcionista."}</RevealText>
              <Reveal className="mt-7"><p className="max-w-lg text-base leading-relaxed text-white/60">A IA assume repetição, velocidade e consistência. Sua equipe preserva decisão, sensibilidade, conhecimento profissional e relacionamento.</p></Reveal>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Reveal className="rounded-2xl border border-white/15 bg-ink/55 p-5 backdrop-blur-xl">
                <div className="mb-4 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.15em] text-signal"><Bot className="size-4" />Secretária IA</div>
                <p className="text-sm leading-relaxed text-white/68">Primeira camada, informações autorizadas, retomadas e agenda.</p>
              </Reveal>
              <Reveal delay={100} className="rounded-2xl border border-white/15 bg-ink/55 p-5 backdrop-blur-xl">
                <div className="mb-4 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.15em] text-signal"><UserRound className="size-4" />Equipe humana</div>
                <p className="text-sm leading-relaxed text-white/68">Exceções, decisões, cuidado profissional e vínculo pessoal.</p>
              </Reveal>
            </div>
          </div>

          <div className="absolute right-6 top-6 hidden items-center gap-3 rounded-full border border-white/20 bg-white/82 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.12em] text-ink backdrop-blur-xl sm:flex">
            <span className="grid size-6 place-items-center rounded-full bg-signal"><Check className="size-3.5" /></span>
            Humano onde gera mais valor
          </div>
        </div>
      </div>
    </section>
  )
}

const implementation = [
  ["Diagnóstico", "Entendemos a jornada atual e priorizamos os gargalos."],
  ["Configuração", "Serviços, linguagem, regras, limites e objetivo comercial."],
  ["Agenda", "Integração com Google Calendar e regras de disponibilidade."],
  ["Testes", "Cenários simulados antes da entrada em operação."],
  ["Operação", "A Secretária entra na rotina comercial da clínica."],
  ["Ajustes", "Acompanhamos e refinamos a operação continuamente."],
]

function ImplementationSection() {
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div><Eyebrow>Implantação completa</Eyebrow><RevealText className="text-4xl font-light leading-[1.02] tracking-[-.055em] sm:text-5xl md:text-6xl">{"Você não recebe um login e um “boa sorte”."}</RevealText></div>
          <Reveal><p className="max-w-lg text-base leading-relaxed text-ink/50">Nós colocamos a operação para funcionar. Tecnologia, processo e comportamento comercial entram no mesmo desenho.</p></Reveal>
        </div>
        <div className="mt-14 divide-y divide-ink/8 border-y border-ink/8">{implementation.map(([title, description], index) => (
          <Reveal key={title} delay={index * 55}><div className="group grid gap-3 py-6 sm:grid-cols-[70px_220px_1fr_auto] sm:items-center"><span className="text-xs font-semibold text-ink/25">0{index + 1}</span><h3 className="text-xl font-medium tracking-[-.035em]">{title}</h3><p className="text-sm leading-relaxed text-ink/45">{description}</p><ArrowRight className="hidden size-4 -translate-x-3 text-ink/20 transition-all group-hover:translate-x-0 group-hover:text-ink sm:block" /></div></Reveal>
        ))}</div>
      </div>
    </section>
  )
}

const included = [
  "Secretária Comercial IA", "Atendimento pelo WhatsApp", "Qualificação",
  "Condução comercial", "Follow-up", "Google Calendar", "Agendamento",
  "Reagendamento e cancelamento", "Encaminhamento para humano",
  "Configuração personalizada", "Testes", "Manutenção e ajustes", "Acompanhamento",
]

function PricingSection() {
  return (
    <section id="investimento" className="bg-cream px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1160px]">
        <div className="text-center">
          <Eyebrow>Investimento</Eyebrow>
          <RevealText className="mx-auto max-w-3xl text-4xl font-light leading-[1.02] tracking-[-.055em] sm:text-5xl md:text-6xl">{"Uma solução. Sem montar um Frankenstein de adicionais."}</RevealText>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ink/48">Sem plano Basic. Sem Calendar como upsell. Sem follow-up vendido à parte. Uma oferta completa.</p>
        </div>
        <Reveal className="mt-14 overflow-hidden rounded-[32px] border border-ink/10 bg-white shadow-[0_30px_90px_rgba(25,34,31,.08)]">
          <div className="grid lg:grid-cols-[.92fr_1.08fr]">
            <div className="bg-ink p-7 text-white sm:p-10 lg:p-12">
              <div className="text-xs font-semibold uppercase tracking-[.16em] text-signal">Operação completa</div>
              <div className="mt-10 border-b border-white/10 pb-8"><div className="text-xs text-white/40">Implantação</div><div className="mt-2 text-5xl font-light tracking-[-.065em]">R$ 1.497</div><p className="mt-3 text-xs leading-relaxed text-white/40">Configuração, personalização, fluxos, agenda, testes e entrada em operação.</p></div>
              <div className="pt-8"><div className="text-xs text-white/40">Operação mensal</div><div className="mt-2 flex items-end gap-2"><span className="text-5xl font-light tracking-[-.065em]">R$ 799</span><span className="pb-1.5 text-xs text-white/35">/mês</span></div><p className="mt-3 text-xs leading-relaxed text-white/40">Infraestrutura, manutenção, ajustes e acompanhamento.</p></div>
              <ArrowButton href={whatsappLink(MAIN_MESSAGE)} variant="light" className="mt-9 w-full">Quero colocar na minha clínica</ArrowButton>
            </div>
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex items-center justify-between"><h3 className="text-xl font-semibold tracking-[-.035em]">Tudo o que está incluído</h3><span className="rounded-full bg-signal px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider">Completo</span></div>
              <div className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">{included.map(item => <div key={item} className="flex items-center gap-3 text-xs font-medium text-ink/65"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#eff9e8] text-emerald"><Check className="size-3" /></span>{item}</div>)}</div>
              <div className="mt-9 rounded-2xl border border-ink/8 bg-mist p-5"><div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald" /><p className="text-xs leading-relaxed text-ink/50"><strong className="text-ink">Sem promessa irresponsável.</strong> A operação melhora a capacidade de condução. O resultado também depende de demanda, oferta, preço, reputação, equipe e comportamento dos pacientes.</p></div></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const faqs = [
  ["Isso é chatbot?", "Não é um menu engessado. A Secretária trabalha com contexto, informações, regras e limites configurados para a clínica."],
  ["Ela substitui minha recepcionista?", "Não precisa. Ela assume partes repetitivas e mantém a jornada andando. Sua equipe entra quando decisão, conhecimento profissional ou relacionamento humano agregam mais valor."],
  ["Ela pode agendar sozinha?", "Sim, quando as regras da clínica permitirem. A solução consulta a disponibilidade e cria o compromisso no Google Calendar."],
  ["E se o paciente quiser reagendar?", "A operação pode lidar com reagendamento e cancelamento dentro das regras definidas pela clínica."],
  ["A IA pode inventar informação?", "A implantação define quais informações podem ser usadas, os limites de resposta e quando a conversa deve ser encaminhada para uma pessoa."],
  ["Ela dá orientação médica?", "Não. A Secretária Comercial IA não substitui avaliação, diagnóstico ou decisão de profissionais de saúde."],
  ["Vocês garantem aumento de consultas?", "Não prometemos um número específico. A solução melhora a capacidade de conduzir contatos até o agendamento, mas o resultado depende de outros fatores da clínica."],
  ["Preciso trocar meu WhatsApp ou Google Calendar?", "A implantação avalia sua estrutura atual e define a configuração adequada. A proposta é integrar o Google Calendar já utilizado pela clínica."],
  ["Quanto custa?", "A implantação completa custa R$ 1.497. Depois, a operação custa R$ 799 por mês."],
]

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
        <div><Eyebrow>Perguntas frequentes</Eyebrow><h2 className="text-4xl font-light leading-[1] tracking-[-.055em] sm:text-5xl">Antes de colocar na rotina.</h2><p className="mt-5 text-sm leading-relaxed text-ink/45">Se sua dúvida não estiver aqui, fale diretamente com a gente.</p><ArrowButton href={whatsappLink(MAIN_MESSAGE)} variant="outline" className="mt-7">Tirar uma dúvida</ArrowButton></div>
        <div className="divide-y divide-ink/8 border-y border-ink/8">{faqs.map(([question, answer], index) => (
          <div key={question}>
            <button onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-6 py-5 text-left"><span className="text-sm font-semibold sm:text-base">{question}</span><span className={`grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 transition-all ${open === index ? "rotate-180 bg-ink text-white" : ""}`}><ChevronDown className="size-3.5" /></span></button>
            <div className={`grid transition-all duration-500 ${open === index ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden"><p className="max-w-2xl text-sm leading-relaxed text-ink/48">{answer}</p></div></div>
          </div>
        ))}</div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-signal px-5 py-24 md:px-10 md:py-32">
      <div className="cta-lines pointer-events-none absolute inset-0 opacity-35" />
      <div className="relative mx-auto max-w-[1100px] text-center">
        <Eyebrow>Do interesse à consulta</Eyebrow>
        <RevealText className="mx-auto max-w-5xl text-[clamp(3rem,7.5vw,7rem)] font-light leading-[.92] tracking-[-.07em] text-ink">{"Quantas conversas poderiam estar mais perto de uma consulta marcada?"}</RevealText>
        <Reveal className="mx-auto mt-7 max-w-2xl"><p className="text-base leading-relaxed text-ink/58">Antes de colocar mais uma ferramenta na clínica, descubra como sua jornada funciona hoje. A Leona analisa. Nós priorizamos. A Secretária conduz.</p></Reveal>
        <Reveal className="mt-9"><ArrowButton href={whatsappLink(XRAY_MESSAGE)}>Quero analisar meu atendimento</ArrowButton></Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink px-5 pb-24 pt-14 text-white md:px-10 md:pb-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1fr_auto] md:items-end">
          <div><Brand light /><p className="mt-5 max-w-md text-sm leading-relaxed text-white/40">Secretária Comercial IA para clínicas.<br />Atendimento · Condução · Follow-up · Agendamento.</p></div>
          <div className="text-left md:text-right"><div className="text-3xl font-light tracking-[-.045em]">Do interesse à consulta.</div><div className="mt-2 text-[10px] uppercase tracking-[.16em] text-signal">WhatsApp + Google Calendar</div></div>
        </div>
        <div className="flex flex-col gap-4 pt-7 text-[10px] text-white/28 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 SECRETAR.IA</span><span>IA não realiza diagnóstico clínico.</span></div>
      </div>
    </footer>
  )
}

export function SecretarLanding() {
  return (
    <div className="min-h-screen bg-cream font-sans text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <JourneySection />
        <XRaySection />
        <ProductSection />
        <BeforeAfter />
        <CalendarSection />
        <HumanSection />
        <ImplementationSection />
        <PricingSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <a href={whatsappLink(MAIN_MESSAGE)} target="_blank" rel="noreferrer" className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-between rounded-full bg-ink py-2 pl-5 pr-2 text-xs font-semibold text-white shadow-2xl md:hidden">Quero agendar mais consultas<span className="grid size-9 place-items-center rounded-full bg-signal text-ink"><MessageCircle className="size-4" /></span></a>
    </div>
  )
}
