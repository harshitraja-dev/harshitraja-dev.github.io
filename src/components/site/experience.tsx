import { motion, useScroll } from "motion/react"
import { useRef } from "react"

import { Backdrop } from "@/components/site/backdrop"
import { Reveal, SectionHeading } from "@/components/site/shared"
import { Skill } from "@/components/site/skill"
import { education, experience } from "@/data/experience"

export function Experience() {
  const list = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.6", "end 0.6"],
  })

  return (
    <section
      id="experience"
      className="relative isolate border-y bg-card py-24 lg:py-32"
    >
      <Backdrop scene="experience" />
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
              <Reveal className="grid gap-x-12 gap-y-2 lg:grid-cols-[12rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
                <p className="text-muted-foreground tabular-nums lg:pt-1">
                  {job.period}
                </p>
                <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                  <h3 className="text-2xl font-semibold">{job.title}</h3>
                  <p className="mt-1 text-muted-foreground">{job.company}</p>
                  <ul className="mt-5 max-w-3xl list-disc space-y-2.5 pl-5 leading-relaxed marker:text-muted-foreground">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 lg:col-start-1 lg:row-start-2 lg:mt-3">
                  <h4 className="font-sans text-sm text-muted-foreground">
                    Worked with
                  </h4>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 font-medium lg:flex-col">
                    {job.tags.map((tag) => (
                      <li key={tag}>
                        <Skill name={tag} />
                      </li>
                    ))}
                  </ul>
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
