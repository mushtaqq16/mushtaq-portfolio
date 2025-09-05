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

let renderer, scene, camera, rafId
let model = null

onMounted(() => {
  // Scene (transparent)
  scene = new THREE.Scene()

  // Camera
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000)
  camera.position.set(0, 1.5, 3)

  // Renderer (transparent)
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setClearAlpha(0)
  container.value.appendChild(renderer.domElement)

  // Lights
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1)
  hemiLight.position.set(0, 20, 0)
  scene.add(hemiLight)

  const dirLight = new THREE.DirectionalLight(0xffffff, 1)
  dirLight.position.set(5, 10, 7.5)
  scene.add(dirLight)

  // Load tree.glb
  const loader = new GLTFLoader()
  loader.load(
    '/models/tree.glb',
    (gltf) => {
      model = gltf.scene
      model.scale.set(0.5, 0.5, 0.5)
      scene.add(model)
    },
    undefined,
    (err) => console.error('Error loading tree.glb:', err)
  )

  const clock = new THREE.Clock()

  function animate() {
    const dt = Math.min(clock.getDelta(), 0.05)

    // gentle rotation for background feel
    if (model) {
      model.rotation.y += 0.2 * dt
    }

    renderer.render(scene, camera)
    rafId = requestAnimationFrame(animate)
  }

  animate()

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
