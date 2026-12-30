import { motion } from "motion/react"

import { Backdrop } from "@/components/site/backdrop"
import { SectionHeading } from "@/components/site/shared"
import { Skill } from "@/components/site/skill"
import { skillGroups } from "@/data/skills"

const groups = [
  ...skillGroups,
  { title: "Spoken", items: ["English (fluent)", "German (B1, in progress)"] },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="relative isolate border-y bg-card py-24 lg:py-32"
    >
      <Backdrop scene="skills" />
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title="Skills">
            What I use at work and in my own projects.
          </SectionHeading>
        </div>
        <dl>
          {groups.map((g) => (
            <motion.div
              key={g.title}
              className="grid gap-x-8 gap-y-3 border-b py-6 first:pt-0 last:border-0 sm:grid-cols-[10rem_minmax(0,1fr)]"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ staggerChildren: 0.03 }}
            >
              <dt className="font-semibold">{g.title}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-3 text-lg">
                {g.items.map((item) => (
                  <motion.span
                    key={item}
                    variants={{
                      hidden: { opacity: 0, y: 8 },
                      show: { opacity: 1, y: 0 },
                    }}
                  >
                    <Skill name={item} />
                  </motion.span>
                ))}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
