"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MessageSquareText, FileCode2, Hammer, ShieldCheck, UserCheck, Rocket, ExternalLink, FileText, Github,
  Linkedin, Mail, Phone, RotateCcw, ChevronDown, Check, Terminal, GitCommitHorizontal, Download,
} from "lucide-react"
import { BlueprintBackground } from "@/components/BlueprintBackground"
import { ThemeToggle } from "@/components/ThemeToggle"
import profile from "@/data/profile.json"
import projects from "@/data/projects.json"
import triad from "@/data/triad.json"

const { personal, skillGroups, experience, education, certifications } = profile
const labs = projects.filter((p) => p.featured)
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
  { kind: "cmd", t: '$ sdlc run --from "business requirement" --to production' },
  { kind: "orch", t: "◆ spec       requirement → BRD → user stories → markdown specs" },
  { kind: "agent", t: "◇ build      backend · frontend · database, feature by feature" },
  { kind: "agent", t: "◇ review     code review · smoke · scalability · latency tests" },
  { kind: "gate", t: "⏸ sign-off   a human approves every stage · budget capped per project" },
  { kind: "agent", t: "◇ deploy     Azure infrastructure, to the security guidelines" },
  { kind: "ok", t: "✓ shipped    live URL · the pipeline I built and run at BEEAH Group" },
  { kind: "dim", t: "  scroll ↓ to walk through it" },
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
          <span className="ml-3 font-mono text-[11px] text-slate-400">agentic-sdlc · run #{1042 + run}</span>
        </div>
        <button
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-slate-400 hover:bg-white/5 hover:text-white"
          aria-label="Replay run"
        >
          <RotateCcw className="h-3 w-3" /> replay
        </button>
      </div>
      <div className="min-h-[280px] space-y-1.5 p-4 font-mono text-[11.5px] leading-relaxed sm:text-[12.5px]">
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
    id: "requirement", icon: MessageSquareText, label: "Requirement", sub: "plain words in",
    detail: "A business owner writes the idea in plain words, or connects an existing codebase. That is all the pipeline needs to start.",
    stack: "Web portal · existing repo intake",
  },
  {
    id: "spec", icon: FileCode2, label: "Spec", sub: "BRD → stories",
    detail: "The requirement becomes a BRD, then features, user stories and markdown specs. The specs tell the agent to ask about gaps instead of guessing, so the build starts from something a reviewer can read and sign.",
    stack: "Attractor task graph · GitHub Spec Kit · BMAD",
  },
  {
    id: "build", icon: Hammer, label: "Build", sub: "full stack",
    detail: "Role agents (backend and API, frontend, database) build feature by feature across a task graph of 148+ tasks, spanning business, design, application, infrastructure and security phases.",
    stack: "Cursor rules, hooks & SDK · Claude Code · TypeScript · Azure AI Foundry",
  },
  {
    id: "verify", icon: ShieldCheck, label: "Verify", sub: "review + tests",
    detail: "Code review, then smoke, scalability and latency tests. Work does not move to the next stage until its gate passes.",
    stack: "Automated quality gates · Playwright · latency testing",
  },
  {
    id: "approve", icon: UserCheck, label: "Sign-off", sub: "human gate",
    detail: "Every stage waits for a human sign-off. A fixed budget per project and model-tier routing (hard tasks to frontier models, simple work to cheaper ones) stop runaway spend.",
    stack: "Approval gates · cost governance · model-tier orchestration",
  },
  {
    id: "deploy", icon: Rocket, label: "Deploy", sub: "live URL",
    detail: "Infrastructure is provisioned on Azure to the group's infrastructure and security guidelines, and the product goes live on a URL the business owner can open.",
    stack: "Azure landing zone · headless cloud execution",
  },
] as const

function Pipeline() {
  const [active, setActive] = useState<(typeof STAGES)[number]["id"]>("spec")
  const stage = STAGES.find((s) => s.id === active)!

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
              <span className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-md ${on ? "scale-110 ring-4 ring-site-accent/15" : ""} transition`}>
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
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-site-body">{stage.detail}</p>
          <p className="mt-3 font-mono text-[11px] text-site-dim">stack: {stage.stack}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ---------- 3. tool registry ---------- */

const SERVER_NAMES = ["full-stack", "spec-sdlc", "llm-rag", "cloud-devops", "agents-evals"]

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
            {SERVER_NAMES[i]}/
          </button>
        ))}
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold text-site-ink">{g.title}</h3>
          <p className="font-mono text-[11px] text-site-ok">
            ● {g.skills.length} in regular use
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
      <li className="relative pb-5">
        <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border border-dashed border-site-accent bg-site-bg" />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono text-xs text-site-dim">staged</span>
          <span className="rounded-full border border-dashed border-site-accent/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-site-accent">NEXT</span>
        </div>
        <p className="mt-1 text-[15px] text-site-muted">
          <span className="font-semibold text-site-ink">Next step:</span> AI architecture and engineering leadership at larger scale
        </p>
      </li>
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
  ["Bank-grade full stack engineering", "Emirates NBD, RBC and TD Bank: Kafka, idempotency, circuit breakers, distributed tracing"],
  ["Ships to production, not just demos", "Enterprise agentic SDLC portal, Azure landing zone and RAG-as-a-Service live at BEEAH Group"],
  ["Spec first, code second", "Requirement → BRD → user stories → specs, with a human sign-off at every gate"],
  ["Measurable outcomes", "+15% retention, −30% release cycle, −25% onboarding time, +40% response speed"],
  ["Governs AI spend and risk", "Fixed budget per project, model-tier routing, infrastructure and security guidelines"],
  ["Keeps building", "Triad, a three-product agent platform (Swarm HQ, AgentAssay, SpecLoom), shipped as a side project in late 2026"],
]

function EvalReport() {
  return (
    <div className="rounded-2xl border border-site-line bg-site-panel/85 shadow-sm backdrop-blur-md p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-site-line pb-4">
        <div>
          <p className="font-mono text-xs text-site-dim">release-check --candidate girish-watwani --target next-role</p>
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

/* ---------- 6. labs ---------- */

function Labs() {
  return (
    <div>
      <div className="rounded-2xl border border-site-accent/40 bg-site-panel/90 p-6 shadow-sm backdrop-blur-md sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-bold text-site-ink">{triad.name}</h3>
            <span className="rounded-full bg-site-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-site-accent">3 PRODUCTS · 1 PLATFORM</span>
          </div>
          <a href={triad.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500">
            Open Triad <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <p className="mt-2 text-[15px] font-medium text-site-accent">{triad.tagline}</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-site-muted">{triad.description}</p>
      </div>
      {/* connector from the platform down to its three products */}
      <div className="mx-auto hidden h-6 w-px bg-site-accent/40 lg:block" />
      <div className="mx-[16.6%] hidden h-px bg-site-accent/40 lg:block" />
      <div className="hidden grid-cols-3 lg:grid">
        {[0, 1, 2].map((i) => <div key={i} className="mx-auto h-4 w-px bg-site-accent/40" />)}
      </div>
    <div className="mt-4 grid gap-4 lg:mt-0 lg:grid-cols-3">
      {labs.map((p) => (
        <div key={p.id} className="flex flex-col rounded-2xl border border-site-line bg-site-panel/85 p-5 shadow-sm backdrop-blur-md">
          <p className="font-mono text-[11px] text-site-dim">{triad.parts.find((x) => x.id === p.id)?.id === "specloom" ? "when software needs building" : "core"} · {p.since}</p>
          <h3 className="mt-2 text-lg font-semibold text-site-ink">{p.name}</h3>
          <p className="text-[13px] font-medium text-site-accent">{p.tagline}</p>
          <p className="mt-2 flex-1 text-[13px] leading-relaxed text-site-muted">{p.description}</p>
          <p className="mt-3 font-mono text-[11px] text-site-dim">{p.technologies.join(" · ")}</p>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border border-site-accent/40 bg-site-accent/10 px-3 py-1 text-xs font-medium text-site-accent hover:bg-site-accent/15">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-site-ok" /> open live <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      ))}
    </div>
    </div>
  )
}

/* ---------- page ---------- */



const NAV = [
  ["#pipeline", "how I deliver"],
  ["#tools", "stack"],
  ["#ledger", "career"],
  ["#labs", "labs"],
  ["#eval", "next step"],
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
        <div className="absolute inset-0 bg-[linear-gradient(rgb(var(--s-line)/0.4)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--s-line)/0.4)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]" />
      </div>
      <BlueprintBackground />
      <div className="pointer-events-none fixed inset-0 z-0 hidden bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,6,15,0.7)_100%)] dark:block" />

      {/* top bar */}
      <header className="sticky top-0 z-30 border-b border-site-line bg-site-bg/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold text-site-ink">
            <Terminal className="h-4 w-4 text-site-accent" /> girish<span className="text-site-accent">.build</span>
          </a>
          <nav className="hidden items-center gap-6 font-mono text-xs text-site-muted md:flex">
            {NAV.map(([h, l]) => (
              <a key={h} href={h} className="hover:text-site-ink">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-site-ok/25 bg-site-ok/10 px-2.5 py-1 font-mono text-[11px] text-site-ok sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-site-ok" /> spec → ship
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
            <Eyebrow>AI Lead · Spec-Driven Full Stack · Abu Dhabi</Eyebrow>
            <h1 className="mt-3 text-5xl font-bold leading-[1.02] tracking-tight text-site-ink sm:text-7xl">
              Girish Watwani
            </h1>
            <p className="mt-4 text-xl leading-snug text-site-body sm:text-2xl">
              I turn a written requirement into{" "}
              <span className="font-semibold text-site-accent">a shipped, tested product</span>, with
              AI agents doing the build and bank-grade engineering holding it together.
            </p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-site-muted">
              14 years of full stack engineering across Emirates NBD, RBC and TD Bank. Today I lead spec-driven,
              AI-native delivery at BEEAH Group, and I am ready for the next step.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#pipeline" className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500">
                See how I deliver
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
            ["14 yrs", "full stack engineering"],
            ["148+", "tasks in the SDLC graph I run"],
            ["3 banks", "Emirates NBD · RBC · TD"],
            ["−30%", "release cycle time at ENBD"],
          ].map(([v, l]) => (
            <div key={l} className="bg-site-panel/90 px-4 py-5 backdrop-blur">
              <p className="font-mono text-3xl font-bold text-site-accent">{v}</p>
              <p className="mt-1 text-xs text-site-muted">{l}</p>
            </div>
          ))}
        </div>

        <Section
          id="pipeline"
          eyebrow="01 · how I deliver"
          title="A requirement goes in. A deployed product comes out."
          intro="The spec-driven delivery pipeline I built and run at BEEAH Group. Click a stage to inspect it."
        >
          <Pipeline />
        </Section>

        <Section
          id="tools"
          eyebrow="02 · stack"
          title="The stack I work in"
          intro="Led by what I use at work: full stack engineering first, then spec-driven delivery, RAG, cloud and agentic AI."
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
          id="labs"
          eyebrow="04 · labs"
          title="What I build on my own time"
          intro="Triad is my side project from the last few weeks: one platform made of three products, each live on its own."
        >
          <Labs />
        </Section>

        <Section
          id="eval"
          eyebrow="05 · next step"
          title="Ready for the next step"
          intro="A release checklist, run on me. Every line points back to something real on this page."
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
            this site was specced, built and reviewed with AI, then approved by a human · <Link href="/resume" className="underline hover:text-site-ink">plain resume</Link> · {strip(personal.contact.website)}
          </p>
        </section>
      </main>
    </div>
  )
}
