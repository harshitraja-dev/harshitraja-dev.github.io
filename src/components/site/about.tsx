import { motion, useScroll, useTransform, type MotionValue } from "motion/react"
import { useRef } from "react"

import { Backdrop } from "@/components/site/backdrop"
import { Reveal } from "@/components/site/shared"

const statement =
  "I've spent 4+ years building software, most of it for architecture, engineering and construction teams. I've led proofs of concept for AECOM and Autodesk, and mentored the junior developers on my team."

const fields = [
  {
    title: "3D and BIM",
    text: "Viewers that stay fast with very large models, and pipelines that keep the building data attached. Autodesk Platform Services, Forge Viewer, Data Exchange GraphQL, Three.js and IFC.",
  },
  {
    title: "Applied AI",
    text: "Retrieval, hybrid search and natural-language assistants built into products people already use. LangChain, Gemini, Qdrant and Whisper.",
  },
  {
    title: "Full-stack .NET",
    text: "ASP.NET Core APIs, React and Angular front ends, WPF desktop tools, Docker and CI. From the database to the interface.",
  },
]

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.28, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  })
  const words = statement.split(" ")

  return (
    <section id="about" className="relative isolate">
      <Backdrop scene="about" />
      <div className="shell py-24 lg:py-36">
        <h2 className="sr-only">About</h2>
        <p
          ref={ref}
          className="relative max-w-5xl font-heading text-3xl leading-[1.25] font-medium tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.2]"
        >
          {words.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}
            </Word>
          ))}
        </p>
        <div className="mt-20 grid gap-10 md:grid-cols-3 md:gap-8">
          {fields.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 0.08}
              className="border-t-2 border-foreground pt-5"
            >
              <h3 className="text-xl font-semibold">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {f.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
