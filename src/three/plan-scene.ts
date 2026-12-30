import * as THREE from "three"

import { addShadowGround, addSun, createStage } from "./stage"

type Segment = [x1: number, z1: number, x2: number, z2: number]

const T = 0.18
const HEIGHT = 2.3
const walls: Segment[] = [
  // outer walls, split around windows and the front door
  [-5, -3.5, -3.6, -3.5],
  [-1.6, -3.5, 1.4, -3.5],
  [3.6, -3.5, 5, -3.5],
  [5, -3.5, 5, -1.6],
  [5, 0.2, 5, 3.5],
  [5, 3.5, 3.4, 3.5],
  [1.4, 3.5, 0.5, 3.5],
  [-0.5, 3.5, -1.8, 3.5],
  [-3.8, 3.5, -5, 3.5],
  [-5, 3.5, -5, 1],
  [-5, -1, -5, -3.5],
  // partitions, split around doors
  [-1, -3.5, -1, -1.4],
  [-1, -0.5, -1, 0.6],
  [-1, 1.5, -1, 3.5],
  [-5, 0, -2.2, 0],
  [-1.3, 0, -1, 0],
  [1.6, -3.5, 1.6, -0.4],
  [1.6, -0.4, 3.2, -0.4],
  [4.1, -0.4, 5, -0.4],
]
const windows: Segment[] = [
  [-3.6, -3.5, -1.6, -3.5],
  [1.4, -3.5, 3.6, -3.5],
  [5, -1.6, 5, 0.2],
  [3.4, 3.5, 1.4, 3.5],
  [-1.8, 3.5, -3.8, 3.5],
  [-5, 1, -5, -1],
]
/** Hinge point, radius, start angle, end angle. */
const doors: [number, number, number, number, number][] = [
  [-0.5, 3.5, 1, 0, -Math.PI / 2],
  [-1, -1.4, 0.9, Math.PI / 2, 0],
  [-1, 1.5, 0.9, -Math.PI / 2, 0],
  [-2.2, 0, 0.9, 0, Math.PI / 2],
  [3.2, -0.4, 0.9, 0, Math.PI / 2],
]

export interface PlanHandle {
  /** 0 = flat drawing seen from above, 1 = standing 3D model. */
  setProgress: (p: number) => void
  setTheme: (dark: boolean) => void
  dispose: () => void
}

export function mountPlan(container: HTMLElement): PlanHandle {
  const stage = createStage(container, 24)
  const { scene, camera, ease } = stage
  addSun(scene, [-7, 13, 7], 9)
  const groundMaterial = addShadowGround(scene, 40, -0.02)

  const wallMaterial = new THREE.MeshStandardMaterial({ roughness: 0.8 })
  const glassMaterial = new THREE.MeshStandardMaterial({
    roughness: 0.1,
    metalness: 0.3,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  })
  const lineMaterial = new THREE.LineBasicMaterial({ transparent: true })

  const model = new THREE.Group()
  scene.add(model)
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  const addRun = (
    [x1, z1, x2, z2]: Segment,
    thickness: number,
    material: THREE.Material
  ) => {
    const mesh = new THREE.Mesh(box, material)
    const alongX = z1 === z2
    const length =
      Math.abs(alongX ? x2 - x1 : z2 - z1) + (thickness === T ? T : -T)
    mesh.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2)
    mesh.scale.set(alongX ? length : thickness, 1, alongX ? thickness : length)
    model.add(mesh)
    return mesh
  }
  const solid = walls.map((s) => {
    const mesh = addRun(s, T, wallMaterial)
    mesh.castShadow = mesh.receiveShadow = true
    return mesh
  })
  const panes = windows.map((s) => addRun(s, 0.05, glassMaterial))

  // Drawing layer: door swings and dimension lines, which fade as the model stands up.
  const points: number[] = []
  const line = (...p: Segment) =>
    points.push(p[0], 0.01, p[1], p[2], 0.01, p[3])
  for (const [x, z, r, a, b] of doors) {
    const at = (t: number) =>
      [x + r * Math.cos(t), z + r * Math.sin(t)] as const
    line(x, z, ...at(b))
    for (let i = 0; i < 16; i++)
      line(...at(a + ((b - a) * i) / 16), ...at(a + ((b - a) * (i + 1)) / 16))
  }
  const tick = (x: number, z: number) =>
    line(x - 0.12, z + 0.12, x + 0.12, z - 0.12)
  line(-5, -4.3, 5, -4.3)
  ;[-5, -1, 1.6, 5].forEach((x) => {
    line(x, -4.5, x, -3.8)
    tick(x, -4.3)
  })
  line(-5.8, -3.5, -5.8, 3.5)
  ;[-3.5, 0, 3.5].forEach((z) => {
    line(-6, z, -5.3, z)
    tick(-5.8, z)
  })
  const lines = new THREE.BufferGeometry()
  lines.setAttribute("position", new THREE.Float32BufferAttribute(points, 3))
  model.add(new THREE.LineSegments(lines, lineMaterial))

  let goal = 0
  let progress = 0
  stage.start((dt) => {
    progress = ease(progress, goal, 6, dt)
    const smooth = progress * progress * (3 - 2 * progress)
    solid.forEach((mesh, i) => {
      const t = THREE.MathUtils.clamp(
        smooth * 1.6 - (i / solid.length) * 0.6,
        0,
        1
      )
      mesh.scale.y = 0.02 + t * HEIGHT
    })
    panes.forEach((mesh) => (mesh.scale.y = 0.02 + smooth * HEIGHT * 0.86))
    lineMaterial.opacity = 1 - smooth * 0.8

    const polar = 0.001 + smooth * 0.92
    const azimuth = smooth * 0.55
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const distance = Math.max(5 / half, 6.7 / (half * camera.aspect))
    camera.position.setFromSphericalCoords(distance, polar, azimuth)
    camera.lookAt(0, smooth * 0.5, 0)
  })

  return {
    setProgress: (p) => {
      goal = p
    },
    setTheme: (dark) => {
      wallMaterial.color.set(dark ? "#b4bec8" : "#5d6974")
      glassMaterial.color.set(dark ? "#ff6a33" : "#f0501a")
      lineMaterial.color.set(dark ? "#8b98a5" : "#6b7782")
      groundMaterial.opacity = dark ? 0.5 : 0.18
    },
    dispose: stage.dispose,
  }
}
