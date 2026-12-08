import Link from "next/link"
import profile from "@/data/profile.json"
import projects from "@/data/projects.json"
import { PrintButton } from "@/components/PrintButton"
import { Download, Mail, Phone, MapPin, Linkedin, Github, Globe, ExternalLink, ArrowRight } from "lucide-react"

const { personal, skillGroups, experience, education, certifications } = profile
const featured = projects.filter((p) => p.featured)
const others = projects.filter((p) => !p.featured)

const PDF = "/Girish_Watwani_Resume.pdf"

const navLinks = [
  { href: "#skills", label: "Skills" },
  { href: "#products", label: "AI Products" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
]

function strip(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "")
}

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-20 mb-3 flex items-center gap-3 break-after-avoid">
      <h2 className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#1d4e89]">{children}</h2>
      <div className="h-px flex-1 bg-[#1d4e89]/25" />
    </div>
  )
}

export const metadata = { title: "Resume | Girish Watwani" }

export default function Resume() {
  return (
    <div className="min-h-screen bg-[#e9ecf1] print:bg-white">
      {/* Top bar (screen only) */}
      <header className="sticky top-0 z-20 border-b border-slate-300/70 bg-white/85 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-[880px] items-center justify-between gap-3 px-4 py-2.5">
          <Link href="/" className="font-serif text-lg font-bold text-slate-900">Girish Watwani <span className="ml-1 hidden sm:inline font-sans text-xs font-medium text-[#1d4e89]">← agent view</span></Link>
          <nav className="hidden md:flex items-center gap-5 text-sm text-slate-600">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#1d4e89]">{l.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <PrintButton />
            <a
              href={PDF}
              download="Girish_Watwani_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1d4e89] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#173f70]"
            >
              <Download className="h-4 w-4" />
              PDF
            </a>
          </div>
        </div>
      </header>

      {/* The sheet */}
      <article className="mx-auto my-6 max-w-[880px] bg-white px-5 py-8 text-[14px] leading-relaxed text-slate-700 shadow-[0_2px_24px_rgba(15,23,42,0.10)] ring-1 ring-slate-200 sm:px-12 sm:py-12 md:my-10 print:my-0 print:max-w-none print:p-0 print:text-[9.5pt] print:leading-snug print:shadow-none print:ring-0">
        {/* Header */}
        <section className="border-b-2 border-[#1d4e89] pb-5 print:pb-3">
          <h1 className="font-serif text-[34px] font-bold leading-tight text-slate-900 sm:text-[40px] print:text-[28pt]">
            {personal.name}
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-[#1d4e89] sm:text-base">{personal.role}</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-slate-600 print:text-[9pt]">
            <li className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{personal.location}</li>
            <li><a className="inline-flex items-center gap-1.5 hover:text-[#1d4e89]" href={`tel:${personal.contact.phone}`}><Phone className="h-3.5 w-3.5" />{personal.contact.phone}</a></li>
            <li><a className="inline-flex items-center gap-1.5 hover:text-[#1d4e89]" href={`mailto:${personal.contact.email}`}><Mail className="h-3.5 w-3.5" />{personal.contact.email}</a></li>
            <li><a className="inline-flex items-center gap-1.5 hover:text-[#1d4e89]" href={personal.contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-3.5 w-3.5" />{strip(personal.contact.linkedin)}</a></li>
            <li><a className="inline-flex items-center gap-1.5 hover:text-[#1d4e89]" href={personal.contact.github} target="_blank" rel="noopener noreferrer"><Github className="h-3.5 w-3.5" />{strip(personal.contact.github)}</a></li>
            <li className="hidden print:inline-flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" />{strip(personal.contact.website)}</li>
          </ul>
        </section>

        {/* Summary */}
        <section className="mt-5 print:mt-3" id="summary">
          <SectionTitle id="summary-title">Profile</SectionTitle>
          <p className="text-slate-700">{personal.summary}</p>
        </section>

        {/* Skills: the most prominent block */}
        <section className="mt-6 print:mt-4 break-inside-avoid">
          <SectionTitle id="skills">Core AI Skills</SectionTitle>
          <div className="grid gap-3 print:gap-2 sm:grid-cols-2">
            {skillGroups.map((g, i) => (
              <div
                key={g.title}
                className={`rounded-md border border-[#1d4e89]/15 bg-[#f3f7fc] p-3 print:p-2 ${i === skillGroups.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <h3 className="mb-2 text-[13px] font-bold text-slate-900 print:mb-1 print:text-[9.5pt]">{g.title}</h3>
                <div className="flex flex-wrap gap-1.5 print:gap-1">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-[#1d4e89]/20 bg-white px-2 py-0.5 text-[12px] font-medium text-[#163d6b] print:px-1.5 print:py-0 print:text-[8.5pt]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education + certifications */}
        <section className="mt-6 print:mt-4 grid gap-6 sm:grid-cols-2 break-inside-avoid">
          <div>
            <SectionTitle id="education">Education</SectionTitle>
            <div className="space-y-2.5">
              {education.map((e) => (
                <div key={e.degree}>
                  <p className="font-semibold text-slate-900">{e.degree}</p>
                  <p className="text-[13px] text-slate-600">{e.institution} · {e.location}</p>
                  <p className="text-[12.5px] text-slate-500">{e.period}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle id="certifications">Certifications</SectionTitle>
            <ul className="space-y-1.5 text-[13px]">
              {certifications.map((c) => (
                <li key={c.title}>
                  <span className="font-medium text-slate-800">{c.title}</span>
                  <span className="text-slate-500">, {c.issuer} ({c.year})</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {/* Featured products */}
        <section className="mt-7 print:mt-0 print:break-before-page">
          <SectionTitle id="products">Featured AI Products · live</SectionTitle>
          <p className="mb-3 flex flex-wrap items-center gap-1.5 text-[13px] text-slate-600">
            One agent platform, built and run by me:
            <span className="font-semibold text-slate-800">Swarm HQ plans</span>
            <ArrowRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-800">SpecLoom builds</span>
            <ArrowRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-slate-800">AgentAssay verifies</span>
          </p>
          <div className="space-y-3">
            {featured.map((p) => (
              <div key={p.id} className="break-inside-avoid rounded-md border border-slate-200 p-3.5 print:p-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="text-[15px] font-bold text-slate-900">
                    {p.name} <span className="font-normal text-slate-500">· {p.category}</span>
                  </h3>
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1d4e89] hover:underline print:text-[8.5pt]">
                      {strip(p.liveUrl)} <ExternalLink className="h-3 w-3 print:hidden" />
                    </a>
                  )}
                </div>
                <p className="mt-1 text-slate-700">{p.description}</p>
                {p.highlights && (
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5 marker:text-[#1d4e89] print:hidden">
                    {p.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                )}
                <p className="mt-1.5 text-[12px] text-slate-500"><span className="font-semibold text-slate-600">Stack:</span> {p.technologies.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-7 print:mt-5">
          <SectionTitle id="experience">Experience</SectionTitle>
          <div className="space-y-5 print:space-y-3">
            {experience.map((job) => (
              <div key={job.company + job.period} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-[15px] font-bold text-slate-900">{job.role}</h3>
                  <span className="text-[13px] font-medium text-slate-500">{job.period}</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-semibold text-[#1d4e89]">{job.company}</p>
                  <span className="text-[12.5px] text-slate-500">{job.location}</span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 print:space-y-0.5 pl-5 marker:text-[#1d4e89]">
                  {job.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p className="mt-1 text-[12px] text-slate-500"><span className="font-semibold text-slate-600">Tools:</span> {job.technologies.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other projects */}
        <section className="mt-7 break-inside-avoid">
          <SectionTitle id="projects">Other Projects</SectionTitle>
          <ul className="space-y-1.5">
            {others.map((p) => (
              <li key={p.id}>
                <span className="font-semibold text-slate-900">{p.name}</span>
                <span className="text-slate-500"> ({p.category})</span>: {p.description}
                {p.liveUrl && (
                  <> <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[#1d4e89] hover:underline">{strip(p.liveUrl)}</a></>
                )}
              </li>
            ))}
          </ul>
        </section>

      </article>

      <footer className="pb-10 text-center text-xs text-slate-500 print:hidden">
        Updated December 2026 · <a href={PDF} className="underline hover:text-[#1d4e89]">Download PDF</a>
      </footer>
    </div>
  )
}
