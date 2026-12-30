import type { MotionValue } from "motion/react"
import { useMotionValueEvent } from "motion/react"
import { useTheme } from "next-themes"
import { useEffect, useRef } from "react"

import { mountPlan, type PlanHandle } from "@/three/plan-scene"

export default function PlanView({
  progress,
}: {
  progress: MotionValue<number>
}) {
  const container = useRef<HTMLDivElement>(null)
  const handle = useRef<PlanHandle>(null)
  const dark = useTheme().resolvedTheme === "dark"

  useEffect(() => {
    try {
      handle.current = mountPlan(container.current!)
      handle.current.setProgress(progress.get())
    } catch {
      // No WebGL: the project text still stands on its own.
    }
    return () => {
      handle.current?.dispose()
      handle.current = null
    }
  }, [progress])
  useEffect(() => handle.current?.setTheme(dark), [dark])
  useMotionValueEvent(progress, "change", (p) => handle.current?.setProgress(p))

  return (
    <div
      ref={container}
      role="img"
      aria-label="A 2D floor plan whose walls rise into a 3D model as you scroll"
      className="absolute inset-0"
    />
  )
}
