"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Mic, Brain, Hammer, ShieldCheck, UserCheck, Rocket, ExternalLink, FileText, Github,
  Linkedin, Mail, Phone, RotateCcw, ChevronDown, Check, Terminal, GitCommitHorizontal, Download,
} from "lucide-react"
import { AgentNetwork } from "@/components/AgentNetwork"
import profile from "@/data/profile.json"
import projects from "@/data/projects.json"

const { personal, skillGroups, experience, education, certifications } = profile
const products = Object.fromEntries(projects.map((p) => [p.id, p]))
const others = projects.filter((p) => !p.featured)

/* ---------- helpers ---------- */

function shortHash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7)
}

const strip = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "")

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal-300/80">{children}</p>
  )
}

/* ---------- 1. live console ---------- */

type Line = { t: string; kind: "cmd" | "orch" | "agent" | "gate" | "ok" | "dim" }

const SCRIPT: Line[] = [
  { kind: "cmd", t: '$ swarm run "introduce Girish to whoever is reading this"' },
  { kind: "orch", t: "◆ orchestrator   split goal → 4 parallel tasks · budget cap $0.40" },
  { kind: "agent", t: "◇ planner        reading 14 years across ENBD, RBC, TD, TCS, BEEAH…" },
  { kind: "agent", t: "◇ builder        weaving spec → skills · products · ledger" },
  { kind: "agent", t: "◇ verifier       AgentAssay: prompt-injection, PII, loop checks" },
  { kind: "gate", t: "⏸ approval gate  publishing needs a human → approved by Girish" },
  { kind: "ok", t: "✓ shipped        3 live products · 1 enterprise SDLC portal" },
  { kind: "dim", t: "  scroll ↓ to see how the swarm works" },
]

const lineColor: Record<Line["kind"], string> = {
  cmd: "text-white",
  orch: "text-violet-300",
  agent: "text-sky-300",
  gate: "text-amber-300",
  ok: "text-emerald-300",
  dim: "text-slate-500",
}

function LiveConsole() {
  const [shown, setShown] = useState(0)
  const [typed, setTyped] = useState("")
  const [run, setRun] = useState(0)

  useEffect(() => {
    setShown(0)
    setTyped("")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setTyped(SCRIPT[0].t)
      setShown(SCRIPT.length)
      return
    }
    const timers: ReturnType<typeof setTimeout>[] = []
    const cmd = SCRIPT[0].t
    for (let i = 1; i <= cmd.length; i++) timers.push(setTimeout(() => setTyped(cmd.slice(0, i)), 300 + i * 28))
    const start = 300 + cmd.length * 28 + 350
    for (let i = 1; i <= SCRIPT.length; i++) timers.push(setTimeout(() => setShown(i), start + (i - 1) * 650))
    return () => timers.forEach(clearTimeout)
  }, [run])

  return (
    <div className="relative rounded-2xl bg-[#080b14]/95 shadow-[0_0_90px_-15px_rgba(167,139,250,0.45)] backdrop-blur">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-3 font-mono text-[11px] text-slate-400">swarm-hq · run #{1042 + run}</span>
        </div>
        <button
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-slate-400 hover:bg-white/5 hover:text-white"
          aria-label="Replay run"
        >
          <RotateCcw className="h-3 w-3" /> replay
        </button>
      </div>
      <div className="min-h-[268px] space-y-1.5 p-4 font-mono text-[11.5px] leading-relaxed sm:text-[12.5px]">
        <p className={lineColor.cmd}>
          {typed}
          {shown === 0 && <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-teal-300" />}
        </p>
        {SCRIPT.slice(1, Math.max(1, shown)).map((l, i) => (
          <motion.p
            key={`${run}-${i}`}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className={`whitespace-pre-wrap ${lineColor[l.kind]}`}
          >
            {l.t}
          </motion.p>
        ))}
      </div>
    </div>
  )
}

/* ---------- 2. pipeline ---------- */

const STAGES = [
  {
    id: "you", icon: Mic, label: "I say it once", sub: "voice or text", color: "from-slate-300 to-slate-500",
    detail: "Every run starts with one sentence from me: on my phone, by voice or text. No tickets, no boilerplate. The goal and my guardrails go in; the swarm figures out the rest.",
  },
  {
    id: "swarm-hq", icon: Brain, label: "Swarm HQ plans", sub: "orchestrator", color: "from-violet-300 to-violet-500",
    detail: "An orchestrator splits the goal and dispatches specialist Claude agents in parallel on my own Mac. A safety guardian quarantines prompt-injection content; spending limits and a folder sandbox keep agents on a leash.",
  },
  {
    id: "specloom", icon: Hammer, label: "SpecLoom builds", sub: "spec → product", color: "from-sky-300 to-sky-500",
    detail: "Software work becomes a spec first: requirements, Given/When/Then stories, a frozen API contract. Then backend, web, mobile and infra agents build in parallel git worktrees behind 30+ automated quality gates.",
  },
  {
    id: "agentassay", icon: ShieldCheck, label: "AgentAssay verifies", sub: "evals + guardrails", color: "from-teal-300 to-teal-500",
    detail: "Nothing ships on vibes. Agents are scored against 22 controls mapped to OWASP Top 10 for LLM Apps and NIST AI RMF. Any critical gap blocks release, and evals decide whether agent-written changes merge.",
  },
  {
    id: "gate", icon: UserCheck, label: "I approve", sub: "human gate", color: "from-amber-200 to-amber-400",
    detail: "Risky actions (pushing code, releasing, deleting, spending) pause for my approval. Routine work runs uninterrupted. Autonomy where it is safe, a human where it matters.",
  },
  {
    id: "ship", icon: Rocket, label: "It ships", sub: "deployed + logged", color: "from-emerald-300 to-emerald-500",
    detail: "Deployed with infrastructure as code, verified after release, and recorded in a hash-chained ledger of decisions and approvals, so every change can be traced back to who asked for it and why.",
  },
] as const

function Pipeline() {
  const [active, setActive] = useState<(typeof STAGES)[number]["id"]>("swarm-hq")
  const stage = STAGES.find((s) => s.id === active)!
  const product = products[active as string]

  useEffect(() => {
    // gently auto-advance until the visitor clicks
    const id = setInterval(() => {
      setActive((cur) => {
        if ((window as unknown as { __pipelineTouched?: boolean }).__pipelineTouched) return cur
        const i = STAGES.findIndex((s) => s.id === cur)
        return STAGES[(i + 1) % STAGES.length].id
      })
    }, 4200)
    return () => clearInterval(id)
  }, [])

  const pick = (id: typeof active) => {
    ;(window as unknown as { __pipelineTouched?: boolean }).__pipelineTouched = true
    setActive(id)
  }

  return (
    <div>
      <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {/* flowing connector (desktop) */}
        <div className="pointer-events-none absolute left-[8%] right-[8%] top-[38px] hidden h-px bg-gradient-to-r from-white/5 via-white/20 to-white/5 lg:block">
          <span className="flow-dot absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-teal-300 shadow-[0_0_12px_3px_rgba(94,234,212,0.6)]" />
        </div>
        {STAGES.map((s, i) => {
          const Icon = s.icon
          const on = s.id === active
          return (
            <button
              key={s.id}
              onClick={() => pick(s.id)}
              className={`group relative flex flex-col items-center rounded-xl border px-2 pb-3 pt-4 text-center transition ${
                on ? "border-white/30 bg-white/[0.07] shadow-[0_0_40px_-10px_rgba(167,139,250,0.7)]" : "border-white/10 bg-[#080b14]/60 backdrop-blur hover:border-white/25"
              }`}
            >
              <span className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${s.color} text-[#07090f] shadow-lg ${on ? "scale-110 ring-4 ring-white/10" : ""} transition`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="mt-2 font-mono text-[10px] text-slate-500">0{i + 1}</span>
              <span className={`text-sm font-semibold ${on ? "text-white" : "text-slate-200"}`}>{s.label}</span>
              <span className="text-[11px] text-slate-500">{s.sub}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-4 rounded-xl border border-white/10 bg-[#080b14]/75 backdrop-blur-md p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-teal-300">stage.{stage.id}</p>
            {product?.liveUrl && (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/40 bg-teal-300/10 px-3 py-1 text-xs font-medium text-teal-200 hover:bg-teal-300/20"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                open live {product.name} <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{stage.detail}</p>
          {product && (
            <p className="mt-3 font-mono text-[11px] text-slate-500">stack: {product.technologies.join(" · ")}</p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ---------- 3. tool registry ---------- */

const SERVER_NAMES = ["agents", "evals", "sdlc", "llm-rag", "platform"]
const SERVER_COLORS = [
  { tab: "bg-violet-400/15 text-violet-200 ring-1 ring-violet-300/40", icon: "text-violet-300", dot: "text-violet-300", card: "hover:border-violet-300/40 hover:bg-violet-400/[0.06]" },
  { tab: "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-300/40", icon: "text-emerald-300", dot: "text-emerald-300", card: "hover:border-emerald-300/40 hover:bg-emerald-400/[0.06]" },
  { tab: "bg-sky-400/15 text-sky-200 ring-1 ring-sky-300/40", icon: "text-sky-300", dot: "text-sky-300", card: "hover:border-sky-300/40 hover:bg-sky-400/[0.06]" },
  { tab: "bg-fuchsia-400/15 text-fuchsia-200 ring-1 ring-fuchsia-300/40", icon: "text-fuchsia-300", dot: "text-fuchsia-300", card: "hover:border-fuchsia-300/40 hover:bg-fuchsia-400/[0.06]" },
  { tab: "bg-amber-400/15 text-amber-200 ring-1 ring-amber-300/40", icon: "text-amber-300", dot: "text-amber-300", card: "hover:border-amber-300/40 hover:bg-amber-400/[0.06]" },
]

function ToolRegistry() {
  const [tab, setTab] = useState(0)
  const g = skillGroups[tab]
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080b14]/75 backdrop-blur-md">
      <div className="flex gap-1 overflow-x-auto border-b border-white/10 p-2">
        {skillGroups.map((sg, i) => (
          <button
            key={sg.title}
            onClick={() => setTab(i)}
            className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs transition ${
              i === tab ? SERVER_COLORS[i].tab : "text-slate-400 hover:text-white"
            }`}
          >
            mcp://{SERVER_NAMES[i]}
          </button>
        ))}
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold text-white">{g.title}</h3>
          <p className={`font-mono text-[11px] ${SERVER_COLORS[tab].dot}`}>
            ● connected · {g.skills.length} tools
          </p>
        </div>
        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            initial="h"
            animate="s"
            variants={{ s: { transition: { staggerChildren: 0.03 } } }}
            className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
          >
            {g.skills.map((s) => (
              <motion.li
                key={s}
                variants={{ h: { opacity: 0, y: 6 }, s: { opacity: 1, y: 0 } }}
                className={`flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-sm text-slate-200 transition ${SERVER_COLORS[tab].card}`}
              >
                <Check className={`h-3.5 w-3.5 shrink-0 ${SERVER_COLORS[tab].icon}`} />
                {s}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ---------- 4. career ledger ---------- */

const LEDGER_DOT = ["border-emerald-300", "border-amber-300", "border-orange-300", "border-rose-300", "border-fuchsia-300", "border-violet-300"]

function Ledger() {
  const [open, setOpen] = useState<number | null>(0)
  const rows = useMemo(() => experience.map((e) => ({ ...e, hash: shortHash(e.company + e.period) })), [])
  return (
    <ol className="relative border-l border-transparent pl-6 [border-image:linear-gradient(to_bottom,#34d399,#fbbf24,#fb7185,transparent)_1]">
      {rows.map((job, i) => {
        const isOpen = open === i
        return (
          <li key={job.hash} className="relative pb-5 last:pb-0">
            <span
              className={`absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                i === 0 ? "border-emerald-300 bg-emerald-300/40 shadow-[0_0_14px_2px_rgba(52,211,153,0.6)]" : `${LEDGER_DOT[i % LEDGER_DOT.length]} bg-[#05060d]`
              }`}
            />
            <button onClick={() => setOpen(isOpen ? null : i)} className="w-full text-left">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-xs text-amber-300/90">{job.hash}</span>
                {i === 0 && (
                  <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">HEAD</span>
                )}
                <span className="font-mono text-xs text-slate-500">{job.period}</span>
              </div>
              <div className="mt-1 flex items-start justify-between gap-3">
                <p className="text-[15px] text-white">
                  <span className="font-semibold">{job.role}</span>
                  <span className="text-slate-400"> @ {job.company}</span>
                </p>
                <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`} />
              </div>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-300">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-teal-300" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[11px] text-slate-500">{job.location} · {job.technologies.join(" · ")}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ol>
  )
}

/* ---------- 5. eval report on the candidate ---------- */

const CHECKS = [
  ["Ships to production, not just demos", "Enterprise agentic SDLC portal live at BEEAH Group"],
  ["Builds his own agent platform", "Swarm HQ, SpecLoom and AgentAssay, all live"],
  ["Guardrails before autonomy", "Approval gates, sandboxes, budget caps, injection quarantine"],
  ["Evaluates agents, not vibes", "OWASP LLM Top 10 and NIST AI RMF controls, eval-gated merges"],
  ["Banking-grade engineering", "Emirates NBD, RBC and TD: Kafka, idempotency, circuit breakers"],
  ["Measurable outcomes", "+15% retention, −30% release cycle, −25% onboarding time"],
]

function EvalReport() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#080b14]/75 backdrop-blur-md p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-xs text-slate-500">agentassay assess --subject &quot;girish-watwani&quot;</p>
          <p className="mt-1 text-lg font-semibold text-white">Readiness report</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-3xl font-bold text-emerald-300">{CHECKS.length}/{CHECKS.length}</p>
          <p className="font-mono text-[11px] text-slate-500">checks passed</p>
        </div>
      </div>
      <ul className="divide-y divide-white/5">
        {CHECKS.map(([c, ev], i) => (
          <motion.li
            key={c}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="flex gap-3 py-3"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15">
              <Check className="h-3 w-3 text-emerald-300" />
            </span>
            <div>
              <p className="text-sm font-medium text-slate-100">{c}</p>
              <p className="text-[13px] text-slate-400">{ev}</p>
            </div>
          </motion.li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-300/30 bg-emerald-300/[0.06] px-4 py-3">
        <p className="font-mono text-sm text-emerald-200">release decision: <span className="font-bold">INTERVIEW</span></p>
        <a href={`mailto:${personal.contact.email}`} className="font-mono text-xs text-emerald-300 underline-offset-4 hover:underline">
          approve → send email
        </a>
      </div>
    </div>
  )
}

/* ---------- page ---------- */

const METRIC_GRAD = [
  "from-violet-300 to-fuchsia-400",
  "from-sky-300 to-cyan-400",
  "from-teal-300 to-emerald-400",
  "from-amber-200 to-orange-400",
]

const NAV = [
  ["#pipeline", "how I work"],
  ["#tools", "tools"],
  ["#ledger", "career"],
  ["#eval", "eval"],
]

function Section({ id, eyebrow, title, intro, accent, children }: {
  id: string; eyebrow: string; title: string; intro?: string; accent: string; children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 py-14 sm:py-20">
      <div className="flex items-center gap-3">
        <span className={`h-px w-10 bg-gradient-to-r ${accent}`} />
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className={`mt-3 bg-gradient-to-r bg-clip-text pb-1 text-3xl font-bold tracking-tight text-transparent sm:text-4xl ${accent}`}>{title}</h2>
      {intro && <p className="mt-2 max-w-2xl text-slate-400">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

export function AgentSite() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05060d] text-slate-300 selection:bg-teal-300/30">
      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
        <div className="aurora aurora-4" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>
      <AgentNetwork />
      <div className="noise pointer-events-none fixed inset-0 z-0 opacity-[0.07] mix-blend-overlay" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(3,4,10,0.75)_100%)]" />

      {/* top bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#05060d]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#" className="flex items-center gap-2 font-mono text-sm text-white">
            <Terminal className="h-4 w-4 text-teal-300" /> girish<span className="text-teal-300">.agents</span>
          </a>
          <nav className="hidden items-center gap-6 font-mono text-xs text-slate-400 md:flex">
            {NAV.map(([h, l]) => (
              <a key={h} href={h} className="hover:text-white">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> 3 agents online
            </span>
            <Link href="/resume" className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#07090f] hover:bg-slate-200">
              <FileText className="h-3.5 w-3.5" /> Resume
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5">
        {/* hero */}
        <section className="grid items-center gap-10 pb-10 pt-12 sm:pt-20 lg:grid-cols-[1fr_1.1fr]">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Eyebrow>AI Lead · Abu Dhabi</Eyebrow>
            <h1 className="shimmer-text mt-3 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              Girish Watwani
            </h1>
            <p className="mt-4 text-xl leading-snug text-slate-300 sm:text-2xl">
              I don&apos;t just use AI.{" "}
              <span className="bg-gradient-to-r from-teal-200 via-sky-300 to-fuchsia-300 bg-clip-text text-transparent">
                I run a team of agents
              </span>{" "}
              and make them safe enough for a bank.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-400">
              14 years of enterprise engineering, now spent on multi-agent orchestration, agent evaluation and
              guardrails, and spec-driven delivery that turns one idea into a tested, deployed product.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#pipeline" className="rounded-lg bg-gradient-to-r from-teal-300 via-sky-300 to-violet-300 px-4 py-2.5 text-sm font-semibold text-[#05060d] shadow-[0_0_30px_-5px_rgba(56,189,248,0.6)] transition hover:brightness-110">
                See how the swarm works
              </a>
              <a href="/Girish_Watwani_Resume.pdf" download className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/5">
                <Download className="h-4 w-4" /> Resume PDF
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <div className="glow-border rounded-2xl p-px">
              <LiveConsole />
            </div>
          </motion.div>
        </section>

        {/* metrics strip */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-violet-400/30 via-sky-400/30 to-emerald-400/30 sm:grid-cols-4">
          {[
            ["3", "agent products live"],
            ["148+", "tasks in the SDLC graph I run"],
            ["22", "guardrail controls per agent"],
            ["14 yrs", "banking & enterprise"],
          ].map(([v, l], i) => (
            <div key={l} className="bg-[#080b14]/85 px-4 py-5 backdrop-blur">
              <p className={`bg-gradient-to-r bg-clip-text font-mono text-3xl font-bold text-transparent ${METRIC_GRAD[i]}`}>{v}</p>
              <p className="mt-1 text-xs text-slate-500">{l}</p>
            </div>
          ))}
        </div>

        <Section
          id="pipeline"
          accent="from-violet-300 via-fuchsia-300 to-sky-300"
          eyebrow="01 · how I work with AI"
          title="One sentence in. A verified product out."
          intro="My own three-part platform. Each stage is a live product I built and use every day. Click a stage to inspect it."
        >
          <Pipeline />
        </Section>

        <Section
          id="tools"
          accent="from-sky-300 via-cyan-300 to-teal-300"
          eyebrow="02 · tool registry"
          title="The skills my agents (and I) call on"
          intro="Grouped the way I'd expose them to an agent: one MCP server per capability."
        >
          <ToolRegistry />
        </Section>

        <Section
          id="ledger"
          accent="from-amber-200 via-orange-300 to-rose-300"
          eyebrow="03 · career ledger"
          title="git log --career"
          intro="Every role is a commit. HEAD is where I am now. Tap one to expand it."
        >
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Ledger />
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#080b14]/75 backdrop-blur-md p-5">
                <p className="font-mono text-xs text-slate-500">other builds</p>
                <ul className="mt-3 space-y-3">
                  {others.map((p) => (
                    <li key={p.id}>
                      <p className="text-sm font-medium text-white">
                        {p.liveUrl ? (
                          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-teal-300">
                            {p.name} <ExternalLink className="inline h-3 w-3" />
                          </a>
                        ) : p.name}
                      </p>
                      <p className="text-[13px] text-slate-400">{p.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#080b14]/75 backdrop-blur-md p-5">
                <p className="font-mono text-xs text-slate-500">education & certs</p>
                <ul className="mt-3 space-y-1.5 text-[13px] text-slate-300">
                  {education.map((e) => (
                    <li key={e.degree}>{e.degree} <span className="text-slate-500">· {e.institution}</span></li>
                  ))}
                  {certifications.map((c) => (
                    <li key={c.title}>{c.title} <span className="text-slate-500">· {c.issuer}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="eval"
          accent="from-emerald-300 via-teal-300 to-sky-300"
          eyebrow="04 · self-assessment"
          title="I ran AgentAssay on myself"
          intro="Half a joke, fully true. Every line below links back to something real on this page."
        >
          <EvalReport />
        </Section>

        {/* contact */}
        <section className="pb-20 pt-6">
          <div className="glow-border-static rounded-2xl border border-white/10 bg-gradient-to-br from-teal-400/15 via-[#080b14]/80 to-fuchsia-500/20 p-6 backdrop-blur-md sm:p-10">
            <p className="font-mono text-sm text-teal-300">$ contact --human girish</p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Some decisions still need a human. Let&apos;s talk.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {[
                { href: `mailto:${personal.contact.email}`, icon: Mail, label: personal.contact.email },
                { href: `tel:${personal.contact.phone}`, icon: Phone, label: personal.contact.phone },
                { href: personal.contact.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: personal.contact.github, icon: Github, label: "GitHub" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#07090f]/60 px-3.5 py-2 text-sm text-slate-200 hover:border-teal-300/50 hover:text-white"
                >
                  <Icon className="h-4 w-4" /> {label}
                </a>
              ))}
            </div>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-600">
            <GitCommitHorizontal className="h-3.5 w-3.5" />
            this site was specced, built and reviewed with Claude, then approved by a human · <Link href="/resume" className="underline hover:text-slate-400">plain resume</Link> · {strip(personal.contact.website)}
          </p>
        </section>
      </main>
    </div>
  )
}
