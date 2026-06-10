import { Timeline } from "@/components/Timeline"
import profileData from "@/data/profile.json"

export const metadata = {
  title: "Experience | Girish Watwani",
  description: "12+ years building AI-native and enterprise-scale systems for Emirates NBD, RBC, Accenture, TCS, and Infosys.",
}

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "5", label: "Global Organizations" },
  { value: "3", label: "Countries" },
  { value: "30%", label: "Faster Release Cycles" },
]

export default function Experience() {
  return (
    <div className="container max-w-5xl py-24 md:py-32">
      <div className="space-y-4 mb-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Career</p>
        <h1 className="text-4xl md:text-5xl font-bold font-heading tracking-tight">Professional Experience</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          From enterprise banking platforms to production AI systems — a track record of
          shipping measurable outcomes at scale.
        </p>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-3xl mx-auto">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border/60 bg-card/60 px-4 py-5 text-center"
          >
            <p className="text-2xl md:text-3xl font-bold font-heading text-primary">{stat.value}</p>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <Timeline items={profileData.experience} />
    </div>
  )
}
