import { Check, Copy, Download } from "lucide-react"
import { useState } from "react"

import { Backdrop } from "@/components/site/backdrop"
import { GithubMark, LinkedinMark, Reveal } from "@/components/site/shared"
import { Button } from "@/components/ui/button"
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/data/site"

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="relative isolate">
      <Backdrop scene="contact" />
      <div className="shell py-24 lg:py-36">
        <Reveal>
          <h2 className="max-w-4xl display text-4xl sm:text-6xl">
            Have a role or a project in mind?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I'm open to new roles in 3D and BIM software, full-stack .NET and
            applied AI. Email is the fastest way to reach me.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-10 inline-block font-heading text-xl font-semibold break-all text-signal underline decoration-2 underline-offset-8 sm:text-3xl"
          >
            {EMAIL}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="outline" onClick={copy} aria-live="polite">
              {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy email"}
            </Button>
            <Button variant="outline" asChild>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <LinkedinMark /> LinkedIn
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <GithubMark /> GitHub
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={RESUME_URL} download>
                <Download /> Résumé
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t">
      <div className="shell flex flex-col justify-between gap-2 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Harshit Raja</p>
        <p>Built with React, Three.js and shadcn/ui</p>
      </div>
    </footer>
  )
}
