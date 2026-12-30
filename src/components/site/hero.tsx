import { ArrowDown, Download, Mail } from "lucide-react"
import { AnimatePresence, motion, useScroll } from "motion/react"
import { Suspense, lazy, useRef, useState } from "react"

import { Backdrop } from "@/components/site/backdrop"
import { GithubMark, LinkedinMark } from "@/components/site/shared"
import { Button } from "@/components/ui/button"
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from "@/data/site"
import { countMatches, elements, queries, toFilter } from "@/three/model"

const BuildingView = lazy(() => import("@/components/site/building-view"))

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const },
  },
}

export function Hero() {
  const [query, setQuery] = useState(queries[0])
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  })

  return (
    <section ref={section} className="relative isolate border-b">
      <Backdrop scene="hero" />
      <div className="shell grid gap-x-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <motion.div
          className="flex flex-col justify-center pt-14 pb-8 lg:py-16"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09 }}
        >
          <motion.h1
            variants={rise}
            className="display text-[2.6rem] sm:text-6xl xl:text-7xl"
          >
            I build software that understands buildings
          </motion.h1>
          <motion.p
            variants={rise}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            I'm Harshit Raja, a full-stack software developer. I make 3D
            viewers, BIM automation and AI features on Autodesk Platform
            Services, Three.js and IFC, backed by C#/.NET, React and Angular.
          </motion.p>
          <motion.div
            variants={rise}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" asChild>
              <a href="#work">
                See my work <ArrowDown />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={RESUME_URL} download>
                <Download /> Résumé
              </a>
            </Button>
            <div className="flex">
              <Button size="icon-lg" variant="ghost" asChild>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GithubMark className="size-[18px]" />
                </a>
              </Button>
              <Button size="icon-lg" variant="ghost" asChild>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedinMark className="size-[18px]" />
                </a>
              </Button>
              <Button size="icon-lg" variant="ghost" asChild>
                <a href={`mailto:${EMAIL}`} aria-label="Email">
                  <Mail className="size-[18px]" />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex min-w-0 flex-col pb-8 lg:pb-10">
          <div className="relative -mx-5 h-[26rem] sm:mx-0 lg:h-auto lg:min-h-[24rem] lg:flex-1">
            <Suspense fallback={null}>
              <BuildingView query={query} scroll={scrollYProgress} />
            </Suspense>
          </div>
          <div>
            <p id="ask" className="text-sm font-medium">
              Ask the model
            </p>
            <div
              role="group"
              aria-labelledby="ask"
              className="mt-3 flex flex-wrap gap-2"
            >
              {queries.map((q) => (
                <Button
                  key={q.id}
                  size="sm"
                  variant={q.id === query.id ? "default" : "outline"}
                  aria-pressed={q.id === query.id}
                  onClick={() => setQuery(q)}
                >
                  {q.label}
                </Button>
              ))}
            </div>
            <div className="mt-4 min-h-12 text-sm" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={query.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <code className="font-mono text-[13px] break-words text-signal">
                    {toFilter(query)}
                  </code>
                  <p className="mt-1 text-muted-foreground tabular-nums">
                    {countMatches(query)} of {elements.length} elements
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              A small demo with preset requests, based on the assistant I built
              for Autodesk's Forge Viewer, which turns plain English into
              GraphQL queries on BIM data.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
