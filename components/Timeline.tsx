"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"

interface TimelineItem {
  company: string
  role: string
  period: string
  location?: string
  highlights: string[]
  technologies: string[]
}

interface TimelineProps {
  items: TimelineItem[]
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Vertical rail */}
      <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

      <div className="space-y-10">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative pl-10 md:pl-14"
          >
            {/* Node */}
            <div className="absolute left-0 md:left-1 top-1.5 flex h-4 w-4 items-center justify-center">
              <span
                className={
                  index === 0
                    ? "h-4 w-4 rounded-full border-2 border-primary bg-primary/20 ring-4 ring-primary/10"
                    : "h-3 w-3 rounded-full border-2 border-muted-foreground/40 bg-background"
                }
              />
            </div>

            <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 md:p-8 transition-colors hover:border-primary/30">
              {/* Header */}
              <div className="flex flex-col gap-1.5 mb-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-xl md:text-2xl font-bold font-heading tracking-tight">
                    {item.role}
                  </h3>
                  {index === 0 && (
                    <Badge className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/15">
                      Current
                    </Badge>
                  )}
                </div>
                <p className="text-base md:text-lg font-medium text-primary">{item.company}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.period}
                  </span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Highlights */}
              <ul className="space-y-2.5 mb-6">
                {item.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm md:text-[15px] leading-relaxed text-muted-foreground">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                {item.technologies.map((tech, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="text-xs font-medium bg-primary/5 border-primary/15 text-foreground/80"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
