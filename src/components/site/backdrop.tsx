import { useInView } from "motion/react"
import { useRef } from "react"

type Color = "blue" | "teal" | "signal"

interface Glow {
  color: Color
  /** Centre, as a percentage of the visible area. */
  x: number
  y: number
  /** Diameter, relative to the longer side of the screen. */
  size: number
  drift: "a" | "b" | "c"
  seconds: number
}

const scenes = {
  // Cool light behind the building, a little warmth at its base.
  hero: [
    { color: "blue", x: 78, y: 30, size: 85, drift: "a", seconds: 16 },
    { color: "signal", x: 98, y: 96, size: 55, drift: "b", seconds: 20 },
    { color: "teal", x: 8, y: 100, size: 60, drift: "c", seconds: 22 },
  ],
  about: [
    { color: "teal", x: 12, y: 20, size: 75, drift: "b", seconds: 18 },
    { color: "blue", x: 88, y: 85, size: 80, drift: "a", seconds: 22 },
  ],
  // Warm on the timeline side.
  experience: [
    { color: "signal", x: 0, y: 35, size: 60, drift: "c", seconds: 18 },
    { color: "blue", x: 95, y: 15, size: 75, drift: "b", seconds: 22 },
  ],
  work: [
    { color: "blue", x: 10, y: 15, size: 75, drift: "a", seconds: 20 },
    { color: "teal", x: 92, y: 60, size: 75, drift: "b", seconds: 18 },
    { color: "signal", x: 35, y: 108, size: 45, drift: "c", seconds: 24 },
  ],
  skills: [
    { color: "teal", x: 15, y: 75, size: 80, drift: "a", seconds: 18 },
    { color: "blue", x: 85, y: 10, size: 70, drift: "c", seconds: 20 },
  ],
  // Closes on the accent colour, rising from the lower edge.
  contact: [
    { color: "signal", x: 72, y: 95, size: 80, drift: "a", seconds: 16 },
    { color: "blue", x: 15, y: 15, size: 75, drift: "b", seconds: 20 },
  ],
} satisfies Record<string, Glow[]>

/** Slow gradient light behind a section. Its parent needs `relative isolate`. */
export function Backdrop({ scene }: { scene: keyof typeof scenes }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    >
      {/* Sticks to the screen, so long sections stay lit from top to bottom. */}
      <div className="sticky top-0 h-svh max-h-full overflow-hidden">
        {scenes[scene].map((g, i) => (
          <div
            key={i}
            className="absolute aspect-square -translate-1/2"
            style={{ left: `${g.x}%`, top: `${g.y}%`, width: `${g.size}vmax` }}
          >
            <div
              className="glow size-full"
              style={{
                backgroundImage: `radial-gradient(closest-side, var(--glow-${g.color}), transparent)`,
                animationName: `drift-${g.drift}`,
                animationDuration: `${g.seconds}s`,
                animationPlayState: visible ? "running" : "paused",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
