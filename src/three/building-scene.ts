import * as THREE from "three"

import {
  LEVELS,
  STOREY,
  elements,
  matches,
  queries,
  type BimElement,
  type ElementCategory,
  type ModelQuery,
} from "./model"
import { addShadowGround, addSun, createStage } from "./stage"

const palette: Record<
  "light" | "dark",
  Record<ElementCategory | "accent", string>
> = {
  light: {
    Floors: "#cbd2d9",
    Columns: "#9aa5b1",
    Walls: "#b9c2cb",
    Windows: "#7da3ba",
    Ducts: "#8793a0",
    accent: "#f0501a",
  },
  dark: {
    Floors: "#aab4bf",
    Columns: "#6d7985",
    Walls: "#808c98",
    Windows: "#5b8aa6",
    Ducts: "#66727e",
    accent: "#ff6a33",
  },
}

const GLASS = 0.42
const GHOST = 0.045

interface Part {
  category: ElementCategory
  level: number
  mesh: THREE.InstancedMesh
  material: THREE.MeshStandardMaterial
  color: THREE.Color
  opacity: number
}

export interface BuildingHandle {
  setQuery: (q: ModelQuery) => void
  setTheme: (dark: boolean) => void
  /** 0 at the top of the page, 1 once the hero has scrolled away. */
  setScroll: (p: number) => void
  dispose: () => void
}

export function mountBuilding(container: HTMLElement): BuildingHandle {
  const stage = createStage(container, 26)
  const { scene, camera, ease } = stage
  addSun(scene, [9, 16, 11], 11)
  const groundMaterial = addShadowGround(scene, 60)

  const building = new THREE.Group()
  scene.add(building)

  // One instanced mesh per category and storey: about 35 draw calls for the whole model.
  const box = new THREE.BoxGeometry(1, 1, 1)
  const storeys: THREE.Group[] = []
  const parts: Part[] = []
  const matrix = new THREE.Matrix4()
  for (let level = 1; level <= LEVELS; level++) {
    const group = new THREE.Group()
    building.add(group)
    storeys.push(group)
    const byCategory = new Map<ElementCategory, BimElement[]>()
    for (const e of elements)
      if (e.level === level)
        byCategory.set(e.category, [...(byCategory.get(e.category) ?? []), e])

    for (const [category, items] of byCategory) {
      const glass = category === "Windows"
      const material = new THREE.MeshStandardMaterial({
        roughness: glass ? 0.12 : 0.75,
        metalness: glass ? 0.3 : 0,
        transparent: true,
        opacity: glass ? GLASS : 1,
      })
      const mesh = new THREE.InstancedMesh(box, material, items.length)
      items.forEach((e, i) => {
        matrix.makeScale(...e.size).setPosition(...e.position)
        mesh.setMatrixAt(i, matrix)
      })
      mesh.receiveShadow = !glass
      group.add(mesh)
      parts.push({
        category,
        level,
        mesh,
        material,
        color: new THREE.Color(),
        opacity: 1,
      })
    }
  }

  let query = queries[0]
  let colors = palette.light
  let scroll = 0
  const retarget = () => {
    for (const part of parts) {
      const on = matches(query, part)
      const glass = part.category === "Windows"
      part.opacity = on ? (glass ? GLASS : 1) : GHOST
      part.color.set(
        on && query.highlight?.includes(part.category)
          ? colors.accent
          : colors[part.category]
      )
      part.mesh.castShadow = on && !glass
      part.material.depthWrite = on && !glass
      part.mesh.renderOrder = on && !glass ? 0 : 1
    }
  }
  retarget()
  parts.forEach((p) => p.material.color.copy(p.color))

  // Drag to turn. Vertical swipes still scroll the page.
  let spin = -0.62
  let yaw = spin
  let velocity = 0
  let dragX: number | null = null
  let idle = true
  const el = container
  el.style.touchAction = "pan-y"
  const down = (e: PointerEvent) => {
    dragX = e.clientX
    idle = false
    el.setPointerCapture(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    if (dragX === null) return
    spin += (e.clientX - dragX) * 0.008
    dragX = e.clientX
  }
  const up = () => {
    dragX = null
  }
  el.addEventListener("pointerdown", down)
  el.addEventListener("pointermove", move)
  el.addEventListener("pointerup", up)
  el.addEventListener("pointercancel", up)
  stage.onDispose(() => {
    el.removeEventListener("pointerdown", down)
    el.removeEventListener("pointermove", move)
    el.removeEventListener("pointerup", up)
    el.removeEventListener("pointercancel", up)
  })

  // Storeys rise into place on load.
  let intro = stage.reducedMotion ? 1 : 0
  let spread = 0
  const target = new THREE.Vector3()
  stage.start((dt) => {
    intro = Math.min(intro + dt / 1.8, 1)
    if (idle && !stage.reducedMotion) velocity = 0.07
    else velocity = ease(velocity, 0, 2, dt)
    spin += velocity * dt
    yaw = ease(yaw, spin, 8, dt)
    building.rotation.y = yaw

    spread = ease(spread, Math.max(query.explode ? 1 : 0, scroll * 0.8), 4, dt)
    storeys.forEach((group, i) => {
      const t = THREE.MathUtils.clamp(intro * 2 - i / LEVELS, 0, 1)
      const settle = 1 - Math.pow(1 - t, 4)
      group.visible = t > 0
      group.position.y = i * STOREY + i * spread * 0.85 + (1 - settle) * 2.5
    })

    for (const p of parts) {
      p.material.opacity = ease(p.material.opacity, p.opacity, 7, dt)
      if (stage.reducedMotion) p.material.color.copy(p.color)
      else p.material.color.lerp(p.color, 1 - Math.exp(-7 * dt))
    }

    // Keep the whole model in frame, whatever the panel's shape.
    const height = LEVELS * STOREY + (LEVELS - 1) * spread * 0.85
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const distance = Math.max(
      (height * 0.5 + 2.2) / half,
      5.9 / (half * camera.aspect)
    )
    target.set(0, height * 0.47, 0)
    camera.position.set(0, target.y + distance * 0.36, distance * 0.94)
    camera.lookAt(target)
  })

  return {
    setQuery: (q) => {
      query = q
      retarget()
    },
    setTheme: (dark) => {
      colors = dark ? palette.dark : palette.light
      groundMaterial.opacity = dark ? 0.45 : 0.16
      scene.environmentIntensity = dark ? 0.35 : 0.55
      retarget()
    },
    setScroll: (p) => {
      scroll = p
    },
    dispose: stage.dispose,
  }
}
