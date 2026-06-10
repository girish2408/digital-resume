"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { GraduationCap, Award, MapPin, Calendar } from "lucide-react"
import profileData from "@/data/profile.json"

const impactMetrics = [
  { value: "12+", label: "Years of Experience", detail: "Banking & enterprise domains" },
  { value: "30%", label: "Faster Release Cycles", detail: "Playwright CI/CD automation at ENBD" },
  { value: "40%", label: "Faster Response Times", detail: "Microservice optimization at RBC" },
  { value: "35%", label: "Higher User Engagement", detail: "Advisor dashboards at TCS" },
]

const skillCategoryLabels: Record<string, string> = {
  ai: "AI & LLM Engineering",
  backend: "Backend",
  frontend: "Frontend",
  infrastructure: "Cloud & Infrastructure",
  databases: "Databases",
  testing: "Testing & Quality",
  messaging: "Messaging & Streaming",
}

export default function About() {
  return (
    <div className="container max-w-5xl py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-16"
      >
        <div className="text-center space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">About</p>
          <h1 className="text-4xl md:text-5xl font-bold font-heading tracking-tight">
            {profileData.personal.name}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {profileData.personal.role}
          </p>
        </div>

        {/* Narrative */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold font-heading">Professional Summary</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <p className="text-lg leading-relaxed">
              Dynamic AI Full Stack Engineer and Solution Architect with 12+ years of experience building scalable,
              high-performance systems across banking and enterprise domains. Specializing in LLM orchestration,
              agentic AI system design, and RAG (Retrieval-Augmented Generation) pipeline development using
              LangChain, LangGraph, OpenAI API, Azure AI Studio, and MCP (Model Context Protocol).
            </p>
            <p className="leading-relaxed">
              Proven record of shipping production-grade AI features — including multi-agent pipelines,
              speech-to-summary systems, and AI-powered developer tools — on a strong foundation of
              Node.js, TypeScript, Angular, Kafka, and MongoDB.
            </p>
            <p className="leading-relaxed">
              Passionate about transforming traditional architectures into intelligent, context-aware solutions
              that enhance decision-making and customer experience. Currently building MCP server plugin suites
              for Claude AI and agentic wealth features at Emirates NBD, while pursuing an MS in Artificial
              Intelligence at UT Austin.
            </p>
          </div>
        </section>

        {/* Impact Metrics */}
        <section>
          <h2 className="text-2xl font-semibold font-heading mb-6">Measurable Impact</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {impactMetrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <Card className="h-full">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-3xl font-bold font-heading text-primary">{metric.value}</CardTitle>
                    <CardDescription className="text-foreground font-medium">{metric.label}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">{metric.detail}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-2xl font-semibold font-heading mb-6">Education</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {profileData.education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5">
                        <CardTitle className="text-base leading-snug">{edu.degree}</CardTitle>
                        <CardDescription className="font-medium text-foreground/80">
                          {edu.institution}
                        </CardDescription>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground pt-1">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> {edu.period}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {edu.location}
                          </span>
                          {edu.status === "In Progress" && (
                            <Badge variant="secondary" className="text-[10px]">In Progress</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* What I Build */}
        <section>
          <h2 className="text-2xl font-semibold font-heading mb-6">What I Build</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {profileData.expertise.specializations.map((spec, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
              >
                <Card className="h-full hover:border-primary/30 transition-colors">
                  <CardHeader className="py-5">
                    <CardTitle className="text-base font-medium leading-snug">{spec}</CardTitle>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills Overview */}
        <section>
          <h2 className="text-2xl font-semibold font-heading mb-6">Core Competencies</h2>
          <div className="space-y-4">
            {Object.entries(profileData.skills).map(([category, skills]) => (
              <Card key={category}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{skillCategoryLabels[category] ?? category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {(skills as string[]).map((skill, idx) => (
                      <Badge key={idx} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-2xl font-semibold font-heading mb-6">Certifications & Training</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {profileData.certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
              >
                <Card className="h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <CardTitle className="text-sm leading-snug">{cert.title}</CardTitle>
                        <CardDescription className="mt-1 text-xs">{cert.issuer} · {cert.year}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground leading-relaxed">{cert.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  )
}
