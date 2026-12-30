import { motion, useScroll } from "motion/react"
import { Suspense, lazy, useRef, useState } from "react"

const PlanView = lazy(() => import("@/components/site/plan-view"))

const loads = [
  { name: "GLB", width: 100, bar: "bg-muted-foreground/35" },
  { name: "LandPack", width: 60, bar: "bg-signal" },
]

export function LoadTimeVisual() {
  return (
    <figure className="flex h-full flex-col justify-center gap-8 p-7 sm:p-10">
      {loads.map((l) => (
        <div key={l.name}>
          <div className="mb-2 flex justify-between font-medium tabular-nums">
            <span>{l.name}</span>
            <span>{l.width}%</span>
          </div>
          <div className="h-10 overflow-hidden rounded-md bg-muted">
            <motion.div
              className={`h-full origin-left rounded-md ${l.bar}`}
              style={{ width: `${l.width}%` }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              // Same speed for both bars, so the shorter one visibly finishes first.
              transition={{ duration: l.width / 55, ease: "linear" }}
            />
          </div>
        </div>
      ))}
      <figcaption className="text-sm text-muted-foreground">
        Load time for large models, relative to GLB
      </figcaption>
    </figure>
  )
}

export function PlanVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.75"],
  })
  return (
    <div ref={ref} className="relative h-full min-h-80">
      <Suspense fallback={null}>
        <PlanView progress={scrollYProgress} />
      </Suspense>
    </div>
  )
}

const answer =
  "Stair enclosure walls need a 2-hour fire rating, including the doors on each landing.".split(
    " "
  )
const page = [92, 78, 88, 64, 95, 84, 90, 52]

export function CitationVisual() {
  const [open, setOpen] = useState(false)
  return (
    <figure className="grid h-full content-center gap-6 p-7 sm:grid-cols-[1.2fr_1fr] sm:p-8">
      <div className="self-center">
        <p className="font-medium">What fire rating do the stair walls need?</p>
        <motion.p
          className="mt-3 leading-relaxed text-muted-foreground"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.8 }}
          transition={{ staggerChildren: 0.05 }}
          onAnimationComplete={() => setOpen(true)}
        >
          {answer.map((w, i) => (
            <motion.span
              key={i}
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
            >
              {w}{" "}
            </motion.span>
          ))}
        </motion.p>
        <button
          type="button"
          aria-pressed={open}
          onClick={() => setOpen((o) => !o)}
          className="mt-3 rounded-md border px-2.5 py-1 text-sm font-medium transition-colors hover:border-signal aria-pressed:border-signal aria-pressed:text-signal"
        >
          Source, page 14
        </button>
        <figcaption className="mt-5 text-sm text-muted-foreground">
          Example question
        </figcaption>
      </div>
      <div
        className="flex aspect-[4/5] flex-col justify-center gap-3 rounded-md border bg-background p-5 max-sm:hidden"
        aria-hidden="true"
      >
        {page.map((w, i) => {
          const cited = i === 3 || i === 4
          return (
            <div
              key={i}
              className="relative h-2.5 rounded-sm bg-muted-foreground/20"
              style={{ width: `${w}%` }}
            >
              {cited && (
                <motion.div
                  className="absolute inset-0 origin-left rounded-sm bg-signal"
                  initial={false}
                  animate={{ scaleX: open ? 1 : 0 }}
                  transition={{
                    duration: 0.35,
                    delay: open ? (i - 3) * 0.25 : 0,
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </figure>
  )
}
