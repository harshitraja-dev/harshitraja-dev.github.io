import type { MotionValue } from "motion/react"
import { useMotionValueEvent } from "motion/react"
import { useTheme } from "next-themes"
import { useEffect, useRef } from "react"

import { mountBuilding, type BuildingHandle } from "@/three/building-scene"
import type { ModelQuery } from "@/three/model"

export default function BuildingView({
  query,
  scroll,
}: {
  query: ModelQuery
  scroll: MotionValue<number>
}) {
  const container = useRef<HTMLDivElement>(null)
  const handle = useRef<BuildingHandle>(null)
  const dark = useTheme().resolvedTheme === "dark"

  useEffect(() => {
    try {
      handle.current = mountBuilding(container.current!)
    } catch {
      // No WebGL: the page still works without the model.
    }
    return () => {
      handle.current?.dispose()
      handle.current = null
    }
  }, [])
  useEffect(() => handle.current?.setTheme(dark), [dark])
  useEffect(() => handle.current?.setQuery(query), [query])
  useMotionValueEvent(scroll, "change", (p) => handle.current?.setScroll(p))

  return (
    <div
      ref={container}
      role="img"
      aria-label="3D model of a seven-storey building. Drag to turn it."
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
    />
  )
}
