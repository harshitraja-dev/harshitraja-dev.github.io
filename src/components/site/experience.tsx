import { motion, useScroll } from "motion/react"
import { useRef } from "react"

import { Reveal, SectionHeading, TechList } from "@/components/site/shared"
import { education, experience } from "@/data/experience"

export function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.6", "end 0.6"],
  })

  return (
    <section id="experience" className="border-y bg-card py-24 lg:py-32">
      <div className="shell">
        <SectionHeading title="Experience" />
        <ol ref={list} className="relative mt-14 pl-7 sm:pl-10">
          <div
            className="absolute inset-y-0 left-0 w-0.5 bg-border"
            aria-hidden="true"
          />
          <motion.div
            className="absolute inset-y-0 left-0 w-0.5 origin-top bg-signal"
            style={{ scaleY: scrollYProgress }}
            aria-hidden="true"
          />
          {experience.map((job) => (
            <li key={job.period} className="pb-16 last:pb-0">
              <Reveal className="grid gap-x-12 gap-y-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
                <div>
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {job.period}
                  </p>
                  <p className="mt-3 display text-5xl text-signal">
                    {job.result.value}
                  </p>
                  <p className="mt-2 max-w-52 text-sm text-muted-foreground">
                    {job.result.label}
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">{job.title}</h3>
                  <p className="mt-1 text-muted-foreground">{job.company}</p>
                  <ul className="mt-5 max-w-3xl list-disc space-y-2.5 pl-5 leading-relaxed marker:text-muted-foreground">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <TechList items={job.tags} className="mt-5" />
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-16 flex flex-col gap-1 border-t pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <p>
            <span className="font-semibold">{education.degree}</span>
            <span className="text-muted-foreground">, {education.school}</span>
          </p>
          <p className="text-sm text-muted-foreground tabular-nums">
            {education.period}, {education.score}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
