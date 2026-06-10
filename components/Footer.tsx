import Link from "next/link"
import { Github, Linkedin, Mail, MapPin } from "lucide-react"

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/agentic-lab", label: "Agentic AI" },
  { href: "/contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container max-w-6xl py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-heading font-bold text-foreground">Girish Watwani</p>
            <p className="text-sm text-muted-foreground mt-1">
              AI Full Stack Engineer &amp; Solution Architect
            </p>
            <p className="text-xs text-muted-foreground mt-1 inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> Abu Dhabi, UAE
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-foreground transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-muted-foreground">
            <a
              href="https://github.com/girish2408"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-foreground hover:bg-accent rounded-full transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/girish-watwani/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-foreground hover:bg-accent rounded-full transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:girish.watwani2008@gmail.com"
              className="p-2 hover:text-foreground hover:bg-accent rounded-full transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          © {new Date().getFullYear()} Girish Watwani. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
