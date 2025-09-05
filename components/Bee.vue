<template>
  <div class="fixed inset-0 w-full h-full pointer-events-none">
    <div ref="container" class="w-full h-full"></div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

const container = ref(null)

let renderer, scene, camera, mixer, rafId
let bee = null

onMounted(() => {
  // Scene (transparent)
  scene = new THREE.Scene()

  // Camera
  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.2, 1000)
  camera.position.set(0, 1.8, 8)

  // Renderer (transparent)
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setClearAlpha(0)
  container.value.appendChild(renderer.domElement)

  // Lights
  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 0.9))
  const key = new THREE.DirectionalLight(0xffffff, 1.1)
  key.position.set(5, 8, 6)
  scene.add(key)

  // Helpers
  function centerAndScale(root, targetLongest = 0.6) {
    let box = new THREE.Box3().setFromObject(root)
    const size = new THREE.Vector3()
    box.getSize(size)
    const maxDim = Math.max(size.x, size.y, size.z) || 1
    const s = targetLongest / maxDim
    root.scale.setScalar(s)
    box = new THREE.Box3().setFromObject(root)
    const c = new THREE.Vector3()
    box.getCenter(c)
    root.position.sub(c).add(new THREE.Vector3(0, 0.8, 0))
  }

  function frameToObject(obj) {
    const rect = renderer.domElement.getBoundingClientRect()
    camera.aspect = rect.width / Math.max(rect.height, 1)
    camera.updateProjectionMatrix()

    const box = new THREE.Box3().setFromObject(obj)
    const size = new THREE.Vector3()
    const c = new THREE.Vector3()
    box.getSize(size); box.getCenter(c)

    const radius = Math.max(size.x, size.y, size.z) * 0.75
    const fovY = (camera.fov * Math.PI) / 180
    const distV = radius / Math.tan(fovY / 2)
    const fovX = 2 * Math.atan(Math.tan(fovY / 2) * camera.aspect)
    const distH = radius / Math.tan(fovX / 2)
    const dist = 1.35 * Math.max(distV, distH)

    const dir = new THREE.Vector3(0.25, 0.35, 0.9).normalize()
    camera.position.copy(c).addScaledVector(dir, dist)
    camera.near = Math.max(0.01, dist / 100)
    camera.far = dist * 100
    camera.lookAt(c)
  }

  // Load GLB + animations
  const loader = new GLTFLoader()
  let prev = new THREE.Vector3()
  const base = new THREE.Vector3(0, 1.2, 0)
  const tmpEuler = new THREE.Euler()
  const tmpQuat = new THREE.Quaternion()

  loader.load(
    '/models/bee.glb',
    (gltf) => {
      bee = gltf.scene
      scene.add(bee)

      centerAndScale(bee, 0.6)
      frameToObject(bee)

      if (gltf.animations && gltf.animations.length) {
        mixer = new THREE.AnimationMixer(bee)
        gltf.animations.forEach((clip) => {
          const action = mixer.clipAction(clip)
          action.play()
          action.setEffectiveTimeScale?.(1.25)
        })
      }

      prev.copy(bee.position)
    },
    undefined,
    (err) => console.error('GLB load error:', err)
  )

  const clock = new THREE.Clock()

  function animate() {
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.getElapsedTime()

    if (bee) {
      const r = 2.2
      const speed = 0.6
      const hoverAmp = 0.25
      const hoverFreq = 2.2

      const target = new THREE.Vector3(
        base.x + Math.cos(t * speed) * r,
        base.y + Math.sin(t * hoverFreq) * hoverAmp + 0.1 * Math.sin(t * 0.7),
        base.z + Math.sin(t * speed) * r
      )

      bee.position.lerp(target, 0.12)

      const vel = target.clone().sub(prev)
      prev.copy(bee.position)

      if (vel.lengthSq() > 1e-6) {
        const yaw = Math.atan2(vel.x, vel.z)
        const pitch = THREE.MathUtils.clamp(-vel.y * 1.5, -0.35, 0.35)
        const roll = THREE.MathUtils.clamp(-Math.atan2(vel.x, Math.abs(vel.z)) * 0.6, -0.45, 0.45)
        tmpEuler.set(pitch, yaw, roll, 'YXZ')
        tmpQuat.setFromEuler(tmpEuler)
        bee.quaternion.slerp(tmpQuat, 0.18)
      }
    }

    mixer?.update(dt)
    renderer.render(scene, camera)
    rafId = requestAnimationFrame(animate)
  }

  rafId = requestAnimationFrame(animate)

  // Resize
  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }
  window.addEventListener('resize', onResize)

  // Cleanup
  onBeforeUnmount(() => {
    cancelAnimationFrame(rafId)
    window.removeEventListener('resize', onResize)
    renderer?.dispose()
  })
})
</script>

<style scoped>
/* Canvas fills screen via fixed inset-0 */
</style>
