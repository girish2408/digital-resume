import type { Metadata } from "next"
import "@fontsource-variable/inter"
import "@fontsource-variable/jetbrains-mono"
import "@fontsource/source-serif-4/600.css"
import "@fontsource/source-serif-4/700.css"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"

const title = "Girish Watwani | AI Lead · Agentic Systems, AI Evaluation & AI-Native SDLC"
const description =
  "AI Lead with 14 years in banking and enterprise. Multi-agent orchestration, agent evaluation and guardrails, spec-driven autonomous SDLC, RAG and MCP. Builder of Swarm HQ, SpecLoom and AgentAssay."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "AI Lead", "Agentic AI", "Multi-Agent Systems", "LangGraph", "CrewAI", "AutoGen", "MCP",
    "AI Evaluation", "LLM Guardrails", "Agent Evals", "Spec-Driven Development", "AI-Native SDLC",
    "Claude Code", "Azure OpenAI", "RAG", "UAE", "Canada",
  ],
  openGraph: { title, description, type: "profile" },
  twitter: { card: "summary", title, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
