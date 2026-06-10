import { ProjectCards } from "@/components/ProjectCards"
import projectsData from "@/data/projects.json"

export const metadata = {
  title: "Projects | Girish Watwani",
  description: "AI developer tools, ad-tech platforms, and fintech products — from MCP plugin suites for Claude AI to deployed self-serve advertising platforms.",
}

export default function Projects() {
  return (
    <div className="container max-w-6xl py-24 md:py-32">
      <div className="text-center space-y-4 mb-16">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Portfolio</p>
        <h1 className="text-4xl md:text-5xl font-bold font-heading tracking-tight">Selected Projects</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          From MCP tooling for Claude AI to a deployed ad-tech platform — products built
          and shipped end to end.
        </p>
      </div>
      <ProjectCards projects={projectsData} />
    </div>
  )
}
