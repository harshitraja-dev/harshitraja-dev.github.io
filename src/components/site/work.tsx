import { ArrowUpRight } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useState, type ReactNode } from "react"

import { Backdrop } from "@/components/site/backdrop"
import {
  CitationVisual,
  LoadTimeVisual,
  PlanVisual,
} from "@/components/site/case-visuals"
import { Reveal, SectionHeading, TechList } from "@/components/site/shared"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  categories,
  projects,
  type Category,
  type Project,
} from "@/data/projects"

const visuals: Record<string, ReactNode> = {
  "Floor Plan → 3D IFC": <PlanVisual />,
  "LandPack 3D Format": <LoadTimeVisual />,
  "AI-DOCS": <CitationVisual />,
}
const cases = Object.keys(visuals).map((title) =>
  projects.find((p) => p.title === title)!
)
const featured = projects.filter((p) => p.featured && !(p.title in visuals))
const rest = projects.filter((p) => !p.featured)

function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.link) return null
  return (
    <div className="flex gap-2">
      {project.live && (
        <Button size="sm" asChild>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
          >
            Open site <ArrowUpRight />
          </a>
        </Button>
      )}
      {project.link && (
        <Button size="sm" variant="outline" asChild>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} code on GitHub`}
          >
            View code <ArrowUpRight />
          </a>
        </Button>
      )}
    </div>
  )
}

function CaseStudy({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <div
        className={`min-h-80 overflow-hidden rounded-xl border bg-card lg:col-span-7 lg:h-[27rem] ${flip ? "lg:order-2" : ""}`}
      >
        {visuals[project.title]}
      </div>
      <Reveal className="lg:col-span-5">
        <h3 className="text-3xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 font-medium text-signal">{project.tagline}</p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.highlights?.map((h) => (
            <li key={h}>
              <Badge variant="secondary">{h}</Badge>
            </li>
          ))}
        </ul>
        <TechList items={project.tech} className="mt-5" />
      </Reveal>
    </article>
  )
}

export function Work() {
  const [filter, setFilter] = useState<Category | "all">("all")
  const shown =
    filter === "all" ? rest : rest.filter((p) => p.categories.includes(filter))

  return (
    <section id="work" className="relative isolate">
      <Backdrop scene="work" />
      <div className="shell py-24 lg:py-32">
        <SectionHeading title="Selected work">
          Production work on 3D and BIM platforms, plus side projects in AI,
          systems and desktop software.
        </SectionHeading>

        <div className="mt-16 space-y-20 lg:space-y-28">
          {cases.map((p, i) => (
            <CaseStudy key={p.title} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-24 grid gap-5 md:grid-cols-2 lg:mt-32">
          {featured.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 2) * 0.08}
              className="flex flex-col rounded-xl border bg-card p-6 transition-colors hover:border-foreground/40 sm:p-8"
            >
              <h3 className="text-2xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-1 font-medium text-signal">{p.tagline}</p>
              <p className="mt-4 mb-6 leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-auto space-y-5">
                <TechList items={p.tech} />
                <ProjectLinks project={p} />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 flex flex-col gap-5 lg:mt-32 lg:flex-row lg:items-end lg:justify-between">
          <h3 className="text-3xl font-semibold tracking-tight">
            More projects
          </h3>
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            spacing={2}
            value={filter}
            onValueChange={(v) => v && setFilter(v as Category | "all")}
            aria-label="Filter projects"
            className="flex-wrap"
          >
            {categories.map((c) => (
              <ToggleGroupItem key={c.id} value={c.id}>
                {c.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <ul className="relative mt-8 overflow-hidden rounded-xl border">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((p, i) => (
              <motion.li
                key={p.title}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
                className={`grid gap-x-10 gap-y-2 px-5 py-6 transition-colors hover:bg-accent sm:px-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_6.5rem] ${i % 2 ? "bg-stripe" : "bg-card"}`}
              >
                <div>
                  <h4 className="font-heading text-lg font-semibold">
                    {p.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{p.tagline}</p>
                </div>
                <div>
                  <p className="leading-relaxed">{p.description}</p>
                  <TechList items={p.tech} className="mt-2" />
                </div>
                <div className="md:text-right">
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} code on GitHub`}
                      className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
                    >
                      View code <ArrowUpRight className="size-4" />
                    </a>
                  ) : p.work ? (
                    <span className="text-sm text-muted-foreground">
                      At work
                    </span>
                  ) : null}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  )
}
