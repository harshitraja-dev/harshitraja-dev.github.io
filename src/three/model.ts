/** A small parametric building. Pure data, so the UI can count elements without loading Three.js. */

export type ElementCategory =
  "Floors" | "Columns" | "Walls" | "Windows" | "Ducts"

export interface BimElement {
  category: ElementCategory
  /** 1-based storey. */
  level: number
  position: [x: number, y: number, z: number]
  size: [x: number, y: number, z: number]
}

export interface ModelQuery {
  id: string
  /** The request, as a person would phrase it. */
  label: string
  categories?: ElementCategory[]
  level?: number
  /** Categories drawn in the accent colour. */
  highlight?: ElementCategory[]
  explode?: boolean
}

export const BAY = 1.5
export const STOREY = 1.15
const SLAB = 0.12

/** Storey footprints on a shared column grid, in bays. */
const storeys = [
  { x0: 0, x1: 5, z0: 0, z1: 3 },
  { x0: 0, x1: 5, z0: 0, z1: 3 },
  { x0: 2, x1: 6, z0: 0, z1: 3 },
  { x0: 2, x1: 6, z0: 0, z1: 3 },
  { x0: 2, x1: 6, z0: 0, z1: 3 },
  { x0: 2, x1: 4, z0: 0, z1: 3 },
  { x0: 2, x1: 4, z0: 0, z1: 3 },
]
export const LEVELS = storeys.length
const core = { x0: 2, x1: 3, z0: 1, z1: 2 }

function buildElements(): BimElement[] {
  const out: BimElement[] = []
  const gx = (i: number) => (i - 3) * BAY
  const gz = (i: number) => (i - 1.5) * BAY
  const clear = STOREY - SLAB
  const midY = SLAB + clear / 2

  storeys.forEach((s, i) => {
    const level = i + 1
    const add = (
      category: ElementCategory,
      position: BimElement["position"],
      size: BimElement["size"]
    ) => out.push({ category, level, position, size })

    const w = (s.x1 - s.x0) * BAY
    const d = (s.z1 - s.z0) * BAY
    const cx = (gx(s.x0) + gx(s.x1)) / 2
    const cz = (gz(s.z0) + gz(s.z1)) / 2
    add("Floors", [cx, SLAB / 2, cz], [w + 0.3, SLAB, d + 0.3])

    // The part of this storey that has no storey above it gets its own roof slab.
    const above = storeys[i + 1]
    const roofs: [number, number][] = !above
      ? [[s.x0, s.x1]]
      : ([
          [s.x0, Math.min(above.x0, s.x1)],
          [Math.max(above.x1, s.x0), s.x1],
        ].filter(([a, b]) => b > a) as [number, number][])
    for (const [a, b] of roofs)
      add(
        "Floors",
        [(gx(a) + gx(b)) / 2, STOREY + SLAB / 2, cz],
        [(b - a) * BAY + 0.3, SLAB, d + 0.3]
      )

    for (let x = s.x0; x <= s.x1; x++)
      for (let z = s.z0; z <= s.z1; z++)
        add("Columns", [gx(x), midY, gz(z)], [0.13, clear, 0.13])

    // Facade: two panels per bay, solid or glazed.
    const facade = (
      alongX: boolean,
      bay: number,
      line: number,
      side: number
    ) => {
      const solid = (bay * 7 + side * 5 + i * 3) % 4 === 0
      for (const half of [0.25, 0.75]) {
        const p = (alongX ? gx(bay) : gz(bay)) + half * BAY
        const length = BAY / 2 - (solid ? 0.02 : 0.05)
        const thickness = solid ? 0.09 : 0.03
        add(
          solid ? "Walls" : "Windows",
          alongX ? [p, midY, line] : [line, midY, p],
          alongX ? [length, clear, thickness] : [thickness, clear, length]
        )
      }
    }
    for (let x = s.x0; x < s.x1; x++) {
      facade(true, x, gz(s.z0) - 0.1, 0)
      facade(true, x, gz(s.z1) + 0.1, 1)
    }
    for (let z = s.z0; z < s.z1; z++) {
      facade(false, z, gx(s.x0) - 0.1, 2)
      facade(false, z, gx(s.x1) + 0.1, 3)
    }

    // Lift and stair core.
    const c = {
      x: (gx(core.x0) + gx(core.x1)) / 2,
      z: (gz(core.z0) + gz(core.z1)) / 2,
    }
    const r = BAY / 2 - 0.12
    add("Walls", [c.x, midY, c.z - r], [2 * r, clear, 0.1])
    add("Walls", [c.x, midY, c.z + r], [2 * r, clear, 0.1])
    add("Walls", [c.x - r, midY, c.z], [0.1, clear, 2 * r])
    add("Walls", [c.x + r, midY, c.z], [0.1, clear, 2 * r])

    // Services: one main run with a branch per bay.
    const ductY = STOREY - 0.16
    const ductZ = gz(core.z1) + 0.35
    add("Ducts", [cx, ductY, ductZ], [w - 0.5, 0.15, 0.24])
    for (let x = s.x0; x < s.x1; x++)
      add(
        "Ducts",
        [gx(x) + BAY / 2, ductY, gz(s.z0) + d / 2],
        [0.12, 0.1, d - 0.7]
      )
  })
  return out
}

export const elements = buildElements()

export const queries: ModelQuery[] = [
  { id: "all", label: "Show the whole model" },
  {
    id: "walls",
    label: "Show all walls on Level 2",
    categories: ["Walls"],
    level: 2,
    highlight: ["Walls"],
  },
  {
    id: "structure",
    label: "Isolate the structure",
    categories: ["Floors", "Columns"],
    highlight: ["Columns"],
  },
  {
    id: "ducts",
    label: "Where do the ducts run?",
    categories: ["Ducts"],
    highlight: ["Ducts"],
  },
  { id: "explode", label: "Pull the storeys apart", explode: true },
]

export function matches(
  q: ModelQuery,
  e: Pick<BimElement, "category" | "level">
) {
  return (
    (!q.categories || q.categories.includes(e.category)) &&
    (q.level === undefined || q.level === e.level)
  )
}

export const countMatches = (q: ModelQuery) =>
  elements.filter((e) => matches(q, e)).length

export function toFilter(q: ModelQuery) {
  const parts: string[] = []
  if (q.categories)
    parts.push(
      q.categories.length === 1
        ? `category: "${q.categories[0]}"`
        : `category: [${q.categories.map((c) => `"${c}"`).join(", ")}]`
    )
  if (q.level !== undefined) parts.push(`level: ${q.level}`)
  return parts.length ? `elements(filter: { ${parts.join(", ")} })` : "elements"
}
