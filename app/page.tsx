"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

import { Download, ArrowRight, Github, Linkedin, Briefcase, Bot, GraduationCap, Terminal, Cpu, MapPin } from "lucide-react"
import { motion } from "framer-motion"

const heroStats = [
  { value: "12+", label: "Years Experience" },
  { value: "15%", label: "User Retention Lift" },
  { value: "30%", label: "Faster Releases" },
]

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background text-foreground overflow-hidden selection:bg-primary/20">

      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.07]" />

        {/* Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-80" />

        {/* Ambient gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[140px]" />
      </div>

      <div className="container relative z-10 px-6 py-28 md:pt-32 md:pb-20 mx-auto min-h-screen flex flex-col justify-center items-center">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 w-full items-center">

          {/* Left Column: Hero & Intro */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col space-y-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
                Open to Opportunities
              </div>
              <div className="hidden sm:inline-flex items-center text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 mr-1" />
                Abu Dhabi, UAE
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05]">
                Girish Watwani
              </h1>
              <p className="text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-indigo-400">
                AI Full Stack Engineer &amp; Solution Architect
              </p>
            </div>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              12+ years architecting scalable systems across <span className="text-foreground font-medium">banking and enterprise</span> domains.
              Now shipping production-grade <span className="text-foreground font-medium">LLM orchestration, RAG pipelines, multi-agent systems, and MCP tooling</span> for
              Emirates NBD&apos;s wealth platforms.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 w-full">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border/60 bg-card/40 backdrop-blur-sm px-3 py-3">
                  <p className="text-xl md:text-2xl font-bold font-heading text-foreground">{stat.value}</p>
                  <p className="text-[11px] md:text-xs text-muted-foreground leading-tight mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-1">
              <Button asChild size="lg" className="rounded-full text-base h-12 px-8 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
                <Link href="/experience">
                  View Experience
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full text-base h-12 px-8 backdrop-blur-sm bg-background/50 hover:bg-background/80">
                <a href="/Girish_April_2026.pdf" download="Girish_Watwani_Resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4 text-muted-foreground">
              <Link href="https://github.com/girish2408" target="_blank" className="hover:text-foreground transition-colors p-2 hover:bg-accent rounded-full">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="https://www.linkedin.com/in/girish-watwani/" target="_blank" className="hover:text-foreground transition-colors p-2 hover:bg-accent rounded-full">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="/agentic-lab" className="hover:text-foreground transition-colors flex items-center gap-2 text-sm font-medium p-2 hover:bg-accent rounded-full">
                <Bot className="h-5 w-5" />
                <span className="hidden sm:inline">Agentic AI Lab</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Bento Grid */}
          <div className="lg:col-span-7 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Card 1: Agentic AI Focus (Large) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="col-span-1 md:col-span-2 p-6 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-md hover:bg-card/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Bot className="w-32 h-32 -mr-8 -mt-8" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-heading">LLM &amp; Agentic Systems</h3>
                  </div>
                  <p className="text-muted-foreground mb-4 max-w-lg">
                    Shipped an AI speech-to-summary pipeline, a 4-tool MCP plugin suite for Claude AI,
                    and a multi-agent Salary Agent concept presented to the ENBD X innovation team —
                    built on LangChain, LangGraph, and Azure AI Studio.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">LangChain</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">LangGraph</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">RAG Pipelines</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">MCP</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">Multi-Agent</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Banking/Enterprise */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="p-6 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-md hover:bg-card/50 transition-colors"
              >
                <div className="p-2.5 w-fit rounded-xl bg-blue-500/10 text-blue-500 mb-4">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2 font-heading">Enterprise Banking</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Architected wealth trading platforms at Emirates NBD &amp; RBC — Dual Currency Investment,
                  Physical Gold, and advisor portals serving real customers at scale.
                </p>
              </motion.div>

              {/* Card 3: Education */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="p-6 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-md hover:bg-card/50 transition-colors"
              >
                <div className="p-2.5 w-fit rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2 font-heading">MS in AI — UT Austin</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pursuing a Master&apos;s in Artificial Intelligence at the University of Texas at Austin,
                  alongside DeepLearning.AI and Palantir Foundry &amp; AIP credentials.
                </p>
              </motion.div>

              {/* Card 4: Tech Stack (Static Grid) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="col-span-1 md:col-span-2 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-md flex flex-col justify-center p-6"
              >
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Terminal className="w-3 h-3" />
                  Core Technologies
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "LangChain", "LangGraph", "MCP", "RAG Pipelines",
                    "Agentic AI", "OpenAI API", "Azure AI Studio", "Palantir Foundry & AIP",
                    "Node.js", "TypeScript", "Python", "Java",
                    "Angular", "React", "Next.js", "GraphQL",
                    "Kafka", "PostgreSQL", "MongoDB", "Redis",
                    "Docker", "Kubernetes", "OpenShift", "Playwright"
                  ].map((tech) => (
                    <span key={tech} className="px-3 py-1.5 rounded-md text-xs font-medium bg-primary/5 text-primary/80 border border-primary/10 hover:bg-primary/10 transition-colors cursor-default">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
