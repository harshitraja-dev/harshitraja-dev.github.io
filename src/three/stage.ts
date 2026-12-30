import * as THREE from "three"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"

export interface Stage {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  reducedMotion: boolean
  /** Eases a value towards its target; jumps straight there under reduced motion. */
  ease: (from: number, to: number, speed: number, dt: number) => number
  start: (frame: (dt: number) => void) => void
  onDispose: (fn: () => void) => void
  dispose: () => void
}

/** Renderer, lights, resizing, pausing off screen and cleanup shared by both scenes. */
export function createStage(container: HTMLElement, fov: number): Stage {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%"
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200)

  const pmrem = new THREE.PMREMGenerator(renderer)
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.55
  pmrem.dispose()

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  resize()

  let raf = 0
  let last = 0
  let frame: ((dt: number) => void) | undefined
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop)
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    frame?.(dt)
    renderer.render(scene, camera)
  }
  const io = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf)
    if (entry.isIntersecting) {
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
  })

  const cleanups: (() => void)[] = []
  return {
    scene,
    camera,
    reducedMotion,
    ease: (from, to, speed, dt) =>
      reducedMotion ? to : THREE.MathUtils.damp(from, to, speed, dt),
    start: (fn) => {
      frame = fn
      io.observe(container)
    },
    onDispose: (fn) => cleanups.push(fn),
    dispose: () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      cleanups.forEach((fn) => fn())
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) {
          o.geometry.dispose()
          ;[o.material].flat().forEach((m: THREE.Material) => m.dispose())
        }
        if (o instanceof THREE.InstancedMesh) o.dispose()
      })
      environment.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}

export function addSun(
  scene: THREE.Scene,
  position: [number, number, number],
  reach: number
) {
  const sun = new THREE.DirectionalLight(0xffffff, 2.2)
  sun.position.set(...position)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.left = sun.shadow.camera.bottom = -reach
  sun.shadow.camera.right = sun.shadow.camera.top = reach
  sun.shadow.camera.far = 60
  sun.shadow.normalBias = 0.03
  scene.add(sun)
  return sun
}

export function addShadowGround(scene: THREE.Scene, size: number, y = 0) {
  const material = new THREE.ShadowMaterial({ opacity: 0.16 })
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(size, size), material)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = y
  ground.receiveShadow = true
  scene.add(ground)
  return material
}
