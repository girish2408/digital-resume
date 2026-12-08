"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Mic, Brain, Hammer, ShieldCheck, UserCheck, Rocket, ExternalLink, FileText, Github,
  Linkedin, Mail, Phone, RotateCcw, ChevronDown, Check, Terminal, GitCommitHorizontal, Download,
} from "lucide-react"
import { AgentNetwork } from "@/components/AgentNetwork"
import { ThemeToggle } from "@/components/ThemeToggle"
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
    <p className="font-mono text-xs uppercase tracking-[0.25em] text-site-accent">{children}</p>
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
  orch: "text-blue-300",
  agent: "text-slate-300",
  gate: "text-amber-200",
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
    <div className="relative rounded-2xl border border-slate-700/70 bg-[#0b1220] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.55)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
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
          {shown === 0 && <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-blue-300" />}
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
    id: "you", icon: Mic, label: "I say it once", sub: "voice or text", color: "from-blue-600 to-blue-800",
    detail: "Every run starts with one sentence from me: on my phone, by voice or text. No tickets, no boilerplate. The goal and my guardrails go in; the swarm figures out the rest.",
  },
  {
    id: "swarm-hq", icon: Brain, label: "Swarm HQ plans", sub: "orchestrator", color: "from-blue-600 to-blue-800",
    detail: "An orchestrator splits the goal and dispatches specialist Claude agents in parallel on my own Mac. A safety guardian quarantines prompt-injection content; spending limits and a folder sandbox keep agents on a leash.",
  },
  {
    id: "specloom", icon: Hammer, label: "SpecLoom builds", sub: "spec → product", color: "from-blue-600 to-blue-800",
    detail: "Software work becomes a spec first: requirements, Given/When/Then stories, a frozen API contract. Then backend, web, mobile and infra agents build in parallel git worktrees behind 30+ automated quality gates.",
  },
  {
    id: "agentassay", icon: ShieldCheck, label: "AgentAssay verifies", sub: "evals + guardrails", color: "from-blue-600 to-blue-800",
    detail: "Nothing ships on vibes. Agents are scored against 22 controls mapped to OWASP Top 10 for LLM Apps and NIST AI RMF. Any critical gap blocks release, and evals decide whether agent-written changes merge.",
  },
  {
    id: "gate", icon: UserCheck, label: "I approve", sub: "human gate", color: "from-blue-600 to-blue-800",
    detail: "Risky actions (pushing code, releasing, deleting, spending) pause for my approval. Routine work runs uninterrupted. Autonomy where it is safe, a human where it matters.",
  },
  {
    id: "ship", icon: Rocket, label: "It ships", sub: "deployed + logged", color: "from-blue-600 to-blue-800",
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
        <div className="pointer-events-none absolute left-[8%] right-[8%] top-[38px] hidden h-px bg-site-line lg:block">
          <span className="flow-dot absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-site-accent shadow-[0_0_10px_2px_rgb(var(--s-accent)/0.5)]" />
        </div>
        {STAGES.map((s, i) => {
          const Icon = s.icon
          const on = s.id === active
          return (
            <button
              key={s.id}
              onClick={() => pick(s.id)}
              className={`group relative flex flex-col items-center rounded-xl border px-2 pb-3 pt-4 text-center transition ${
                on ? "border-site-accent/60 bg-site-panel shadow-[0_10px_30px_-12px_rgb(var(--s-accent)/0.45)]" : "border-site-line bg-site-panel/70 backdrop-blur hover:border-site-accent/40"
              }`}
            >
              <span className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${s.color} text-white shadow-md ${on ? "scale-110 ring-4 ring-site-accent/15" : ""} transition`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="mt-2 font-mono text-[10px] text-site-dim">0{i + 1}</span>
              <span className="text-sm font-semibold text-site-ink">{s.label}</span>
              <span className="text-[11px] text-site-dim">{s.sub}</span>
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
          className="mt-4 rounded-xl border border-site-line bg-site-panel/90 shadow-sm backdrop-blur-md p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs text-site-accent">stage.{stage.id}</p>
            {product?.liveUrl && (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-site-accent/40 bg-site-accent/10 px-3 py-1 text-xs font-medium text-site-accent hover:bg-site-accent/15"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-site-ok" />
                open live {product.name} <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-site-body">{stage.detail}</p>
          {product && (
            <p className="mt-3 font-mono text-[11px] text-site-dim">stack: {product.technologies.join(" · ")}</p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ---------- 3. tool registry ---------- */

const SERVER_NAMES = ["agents", "evals", "sdlc", "llm-rag", "platform"]

function ToolRegistry() {
  const [tab, setTab] = useState(0)
  const g = skillGroups[tab]
  return (
    <div className="overflow-hidden rounded-2xl border border-site-line bg-site-panel/85 shadow-sm backdrop-blur-md">
      <div className="flex gap-1 overflow-x-auto border-b border-site-line p-2">
        {skillGroups.map((sg, i) => (
          <button
            key={sg.title}
            onClick={() => setTab(i)}
            className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs transition ${
              i === tab ? "bg-site-accent/10 text-site-accent ring-1 ring-site-accent/40" : "text-site-muted hover:text-site-ink"
            }`}
          >
            mcp://{SERVER_NAMES[i]}
          </button>
        ))}
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold text-site-ink">{g.title}</h3>
          <p className="font-mono text-[11px] text-site-ok">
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
                className="flex items-center gap-2 rounded-lg border border-site-line bg-site-bg/60 px-3 py-2 text-sm text-site-body transition hover:border-site-accent/40"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-site-accent" />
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

function Ledger() {
  const [open, setOpen] = useState<number | null>(0)
  const rows = useMemo(() => experience.map((e) => ({ ...e, hash: shortHash(e.company + e.period) })), [])
  return (
    <ol className="relative border-l border-site-line pl-6">
      {rows.map((job, i) => {
        const isOpen = open === i
        return (
          <li key={job.hash} className="relative pb-5 last:pb-0">
            <span
              className={`absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                i === 0 ? "border-site-accent bg-site-accent shadow-[0_0_0_4px_rgb(var(--s-accent)/0.15)]" : "border-site-dim/60 bg-site-bg"
              }`}
            />
            <button onClick={() => setOpen(isOpen ? null : i)} className="w-full text-left">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-xs text-site-accent">{job.hash}</span>
                {i === 0 && (
                  <span className="rounded-full bg-site-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-site-accent">HEAD</span>
                )}
                <span className="font-mono text-xs text-site-dim">{job.period}</span>
              </div>
              <div className="mt-1 flex items-start justify-between gap-3">
                <p className="text-[15px] text-site-ink">
                  <span className="font-semibold">{job.role}</span>
                  <span className="text-site-muted"> @ {job.company}</span>
                </p>
                <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-site-dim transition ${isOpen ? "rotate-180" : ""}`} />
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
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-site-body">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-site-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[11px] text-site-dim">{job.location} · {job.technologies.join(" · ")}</p>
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
    <div className="rounded-2xl border border-site-line bg-site-panel/85 shadow-sm backdrop-blur-md p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-site-line pb-4">
        <div>
          <p className="font-mono text-xs text-site-dim">agentassay assess --subject &quot;girish-watwani&quot;</p>
          <p className="mt-1 text-lg font-semibold text-site-ink">Readiness report</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-3xl font-bold text-site-ok">{CHECKS.length}/{CHECKS.length}</p>
          <p className="font-mono text-[11px] text-site-dim">checks passed</p>
        </div>
      </div>
      <ul className="divide-y divide-site-line">
        {CHECKS.map(([c, ev], i) => (
          <motion.li
            key={c}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="flex gap-3 py-3"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-site-ok/15">
              <Check className="h-3 w-3 text-site-ok" />
            </span>
            <div>
              <p className="text-sm font-medium text-site-ink">{c}</p>
              <p className="text-[13px] text-site-muted">{ev}</p>
            </div>
          </motion.li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-site-ok/30 bg-site-ok/[0.07] px-4 py-3">
        <p className="font-mono text-sm text-site-ok">release decision: <span className="font-bold">INTERVIEW</span></p>
        <a href={`mailto:${personal.contact.email}`} className="font-mono text-xs font-semibold text-site-ok underline-offset-4 hover:underline">
          approve → send email
        </a>
      </div>
    </div>
  )
}

/* ---------- page ---------- */



const NAV = [
  ["#pipeline", "how I work"],
  ["#tools", "tools"],
  ["#ledger", "career"],
  ["#eval", "eval"],
]

function Section({ id, eyebrow, title, intro, children }: {
  id: string; eyebrow: string; title: string; intro?: string; children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-20 py-14 sm:py-20">
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-site-accent" />
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="mt-3 pb-1 text-3xl font-bold tracking-tight text-site-ink sm:text-4xl">{title}</h2>
      {intro && <p className="mt-2 max-w-2xl text-site-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

export function AgentSite() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-site-bg text-site-body selection:bg-site-accent/20">
      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(var(--s-line)/0.35)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--s-line)/0.35)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>
      <AgentNetwork />
      <div className="pointer-events-none fixed inset-0 z-0 hidden bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,6,15,0.7)_100%)] dark:block" />

      {/* top bar */}
      <header className="sticky top-0 z-30 border-b border-site-line bg-site-bg/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold text-site-ink">
            <Terminal className="h-4 w-4 text-site-accent" /> girish<span className="text-site-accent">.agents</span>
          </a>
          <nav className="hidden items-center gap-6 font-mono text-xs text-site-muted md:flex">
            {NAV.map(([h, l]) => (
              <a key={h} href={h} className="hover:text-site-ink">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-site-ok/25 bg-site-ok/10 px-2.5 py-1 font-mono text-[11px] text-site-ok sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-site-ok" /> 3 agents online
            </span>
            <ThemeToggle />
            <Link href="/resume" className="inline-flex items-center gap-1.5 rounded-lg bg-site-ink px-3 py-1.5 text-xs font-semibold text-site-bg hover:opacity-90">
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
            <h1 className="mt-3 text-5xl font-bold leading-[1.02] tracking-tight text-site-ink sm:text-7xl">
              Girish Watwani
            </h1>
            <p className="mt-4 text-xl leading-snug text-site-body sm:text-2xl">
              I don&apos;t just use AI.{" "}
              <span className="font-semibold text-site-accent">I run a team of agents</span>{" "}
              and make them safe enough for a bank.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-site-muted">
              14 years of enterprise engineering, now spent on multi-agent orchestration, agent evaluation and
              guardrails, and spec-driven delivery that turns one idea into a tested, deployed product.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#pipeline" className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500">
                See how the swarm works
              </a>
              <a href="/Girish_Watwani_Resume.pdf" download className="inline-flex items-center gap-1.5 rounded-lg border border-site-line bg-site-panel/70 px-4 py-2.5 text-sm font-medium text-site-ink hover:border-site-accent/50">
                <Download className="h-4 w-4" /> Resume PDF
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <LiveConsole />
          </motion.div>
        </section>

        {/* metrics strip */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-site-line bg-site-line sm:grid-cols-4">
          {[
            ["3", "agent products live"],
            ["148+", "tasks in the SDLC graph I run"],
            ["22", "guardrail controls per agent"],
            ["14 yrs", "banking & enterprise"],
          ].map(([v, l]) => (
            <div key={l} className="bg-site-panel/90 px-4 py-5 backdrop-blur">
              <p className="font-mono text-3xl font-bold text-site-accent">{v}</p>
              <p className="mt-1 text-xs text-site-muted">{l}</p>
            </div>
          ))}
        </div>

        <Section
          id="pipeline"
          eyebrow="01 · how I work with AI"
          title="One sentence in. A verified product out."
          intro="My own three-part platform. Each stage is a live product I built and use every day. Click a stage to inspect it."
        >
          <Pipeline />
        </Section>

        <Section
          id="tools"
          eyebrow="02 · tool registry"
          title="The skills my agents (and I) call on"
          intro="Grouped the way I'd expose them to an agent: one MCP server per capability."
        >
          <ToolRegistry />
        </Section>

        <Section
          id="ledger"
          eyebrow="03 · career ledger"
          title="git log --career"
          intro="Every role is a commit. HEAD is where I am now. Tap one to expand it."
        >
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Ledger />
            <div className="space-y-6">
              <div className="rounded-2xl border border-site-line bg-site-panel/85 shadow-sm backdrop-blur-md p-5">
                <p className="font-mono text-xs text-site-dim">other builds</p>
                <ul className="mt-3 space-y-3">
                  {others.map((p) => (
                    <li key={p.id}>
                      <p className="text-sm font-medium text-site-ink">
                        {p.liveUrl ? (
                          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-site-accent">
                            {p.name} <ExternalLink className="inline h-3 w-3" />
                          </a>
                        ) : p.name}
                      </p>
                      <p className="text-[13px] text-site-muted">{p.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-site-line bg-site-panel/85 shadow-sm backdrop-blur-md p-5">
                <p className="font-mono text-xs text-site-dim">education & certs</p>
                <ul className="mt-3 space-y-1.5 text-[13px] text-site-body">
                  {education.map((e) => (
                    <li key={e.degree}>{e.degree} <span className="text-site-dim">· {e.institution}</span></li>
                  ))}
                  {certifications.map((c) => (
                    <li key={c.title}>{c.title} <span className="text-site-dim">· {c.issuer}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="eval"
          eyebrow="04 · self-assessment"
          title="I ran AgentAssay on myself"
          intro="Half a joke, fully true. Every line below links back to something real on this page."
        >
          <EvalReport />
        </Section>

        {/* contact */}
        <section className="pb-20 pt-6">
          <div className="rounded-2xl border border-site-line bg-site-panel/90 p-6 shadow-sm backdrop-blur-md sm:p-10">
            <p className="font-mono text-sm text-site-accent">$ contact --human girish</p>
            <h2 className="mt-2 text-2xl font-semibold text-site-ink sm:text-3xl">Some decisions still need a human. Let&apos;s talk.</h2>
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
                  className="inline-flex items-center gap-2 rounded-lg border border-site-line bg-site-bg px-3.5 py-2 text-sm text-site-body hover:border-site-accent/50 hover:text-site-ink"
                >
                  <Icon className="h-4 w-4" /> {label}
                </a>
              ))}
            </div>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px] text-site-dim">
            <GitCommitHorizontal className="h-3.5 w-3.5" />
            this site was specced, built and reviewed with Claude, then approved by a human · <Link href="/resume" className="underline hover:text-site-ink">plain resume</Link> · {strip(personal.contact.website)}
          </p>
        </section>
      </main>
    </div>
  )
}
