<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

/** Ambient audio (same as your version) */
const audioPlayer = ref<HTMLAudioElement | null>(null)
const isPlaying = ref(false)
const audioContext = ref<AudioContext | null>(null)
const oscillators = ref<any[]>([])
const statusMessage = ref('Ready to create amazing experiences')

/** SVG particle positions (static so SSR is stable) */
type Dot = { x: number; y: number; r: number; delay: number; dur: number }
const dots: Dot[] = Array.from({ length: 32 }, (_, i) => ({
  x: (i * 127) % 100,
  y: (i * 73) % 100,
  r: 0.65 + ((i * 19) % 10) / 20,
  delay: ((i * 37) % 60) / 10,
  dur: 6 + ((i * 11) % 40) / 10
}))

/** Ambient audio helpers */
const createAmbientMusic = async () => {
  try {
    audioContext.value = new (window.AudioContext || (window as any).webkitAudioContext)()
    const freqs = [220, 330, 440, 550]
    const created: any[] = []
    freqs.forEach((f, idx) => {
      const osc = audioContext.value!.createOscillator()
      const gain = audioContext.value!.createGain()
      const filter = audioContext.value!.createBiquadFilter()
      osc.type = (['sine', 'triangle', 'sine', 'triangle'] as OscillatorType[])[idx]
      osc.frequency.setValueAtTime(f, audioContext.value!.currentTime)
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(800 + idx * 200, audioContext.value!.currentTime)
      gain.gain.setValueAtTime(0, audioContext.value!.currentTime)
      gain.gain.linearRampToValueAtTime(0.02 + idx * 0.005, audioContext.value!.currentTime + 1)
      osc.connect(filter); filter.connect(gain); gain.connect(audioContext.value!.destination)
      osc.frequency.linearRampToValueAtTime(f * 1.02, audioContext.value!.currentTime + 8)
      osc.start()
      created.push({ osc, gain })
    })
    oscillators.value = created
    return true
  } catch {
    return false
  }
}
const stopAmbientMusic = () => {
  oscillators.value.forEach(({ osc, gain }) => {
    try {
      gain.gain.linearRampToValueAtTime(0, audioContext.value!.currentTime + 0.5)
      osc.stop(audioContext.value!.currentTime + 0.5)
    } catch {}
  })
  oscillators.value = []
  if (audioContext.value) { audioContext.value.close(); audioContext.value = null }
}
const toggleMusic = async () => {
  if (!isPlaying.value) {
    statusMessage.value = 'Creating ambient atmosphere...'
    if (await createAmbientMusic()) {
      isPlaying.value = true
      statusMessage.value = 'Ambient music playing softly ♪'
    } else statusMessage.value = 'Audio unavailable - browser restrictions'
  } else {
    stopAmbientMusic()
    isPlaying.value = false
    statusMessage.value = 'Ready to create amazing experiences'
  }
}
onUnmounted(() => { if (isPlaying.value) stopAmbientMusic() })
</script>

<template>
  <!-- 🔁 Make page background transparent (or lightly translucent) -->
  <div class="min-h-screen relative overflow-hidden bg-transparent">
    <!-- ===== Cinematic SVG Background (Aurora + Particles + Grain) ===== -->
    <ClientOnly>
      <!-- Keep SVG UNDER the WebGL backgrounds: -z-10 -->
      <svg class="absolute inset-0 -z-10 w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#60A5FA"/>
            <stop offset="0.5" stop-color="#A78BFA"/>
            <stop offset="1" stop-color="#F472B6"/>
          </linearGradient>
          <filter id="blur24"><feGaussianBlur stdDeviation="24"/></filter>

          <!-- Film grain -->
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="8" />
            <feColorMatrix type="saturate" values="0"/>
          </filter>
        </defs>

        <!-- Aurora bands -->
        <path
          d="M-100,340 C280,260 620,420 980,340 C1220,290 1440,380 1640,330 L1640,900 L-100,900 Z"
          fill="url(#aurora)" opacity="0.35" filter="url(#blur24)"
          v-gsap.to="{ x: 70, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' }"
        />
        <path
          d="M-100,220 C300,160 720,300 1120,220 C1340,170 1540,240 1640,190 L1640,900 L-100,900 Z"
          fill="url(#aurora)" opacity="0.28" filter="url(#blur24)"
          v-gsap.to="{ x: -90, duration: 11, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.4 }"
        />

        <!-- Particles -->
        <g opacity="0.45">
          <circle v-for="(d, i) in dots" :key="i"
                  :cx="(d.x/100)*1440" :cy="(d.y/100)*900" :r="d.r*2"
                  fill="#60A5FA"
                  v-gsap.to="{
                    y: -18,
                    x: 12,
                    duration: d.dur,
                    delay: d.delay,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut'
                  }" />
        </g>

        <!-- Film grain overlay -->
        <rect x="0" y="0" width="1440" height="900" filter="url(#grain)" opacity="0.06"
              v-gsap.to="{ opacity: 0.09, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' }"/>
      </svg>
    </ClientOnly>

    <!-- ===== Main content ===== -->
    <div class="relative z-10 min-h-screen flex items-center">
      <div class="container mx-auto px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center"
             v-gsap.whenVisible.stagger.from="{ opacity: 0, y: 26, duration: 0.6, stagger: 0.12, ease: 'power2.out' }">

        
          <div class="text-center lg:text-left space-y-8">
            <div>
              <span class="inline-block ml-2 text-5xl font-bold"
                    v-gsap.whenVisible.from="{ rotate: -18, opacity: 0, duration: 0.6, ease: 'power3.out' }">Hi! 👋</span>
              <p class="text-4xl" v-gsap.whenVisible.from="{ y: 20, opacity: 0, duration: 0.5, delay: 0.1 }">I'm</p>
              <h1 class="text-5xl lg:text-7xl font-black leading-tight">
                <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent"
                      v-gsap.whenVisible.from="{ opacity: 0, y: 30, duration: 0.7, ease: 'power2.out' }">
                  Mushtaq
                </span>
                <span class="text-gray-800"
                      v-gsap.whenVisible.from="{ opacity: 0, x: 30, duration: 0.7, ease: 'power2.out', delay: 0.05 }">
                  Ahmad
                </span>
              </h1>
            </div>

            <div>
              <h2 class="text-2xl lg:text-3xl font-bold text-gray-700"
                  v-gsap.from="{ opacity: 0, y: 20, duration: 0.6 }">
                Frontend Developer & Software Engineer
              </h2>

              <p class="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                 v-gsap.whenVisible.animateText="{
                   split: 'words',
                   opacity: 0,
                   y: 14,
                   duration: 1,
                   ease: 'power3.out',
                   stagger: { each: 0.03, from: 'start' }
                 }">
                Passionate about creating modern, responsive web applications with exceptional user experiences.
                Specialized in Vue.js, Nuxt.js, and React.
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex items-center justify-center lg:justify-start gap-3"
                   v-gsap.whenVisible.from="{ opacity: 0, x: -20, duration: 0.5 }">
                <div class="w-2 h-2 rounded-full" style="background:#3B82F6"></div>
                <span class="text-gray-600 font-medium">BS Software Engineering</span>
              </div>
              <div class="flex items-center justify-center lg:justify-start gap-3"
                   v-gsap.whenVisible.from="{ opacity: 0, x: -20, duration: 0.5, delay: 0.1 }">
                <div class="w-2 h-2 rounded-full" style="background:#8B5CF6"></div>
                <span class="text-gray-600 font-medium">Frontend Development Expert</span>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <NuxtLink to="/contact"
                        class="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transition"
                        v-gsap.whenVisible.from="{ opacity: 0, y: 18, duration: 0.55, ease: 'power2.out' }">
                Contact Me
              </NuxtLink>

              <button @click="toggleMusic"
                      class="px-8 py-4 rounded-xl bg-white/80 backdrop-blur-sm text-gray-700 font-semibold shadow-lg border border-gray-200 hover:border-blue-300 transition"
                      v-gsap.whenVisible.from="{ opacity: 0, y: 18, duration: 0.55, ease: 'power2.out', delay: 0.08 }">
                {{ isPlaying ? '🔇 Stop' : '🎵 Play' }} Ambience
              </button>
            </div>

            <p class="text-sm text-gray-500"
               v-gsap.whenVisible.from="{ opacity: 0, y: 10, duration: 0.5, delay: 0.15 }">
              {{ statusMessage }}
            </p>
          </div>

          <!-- Right: Photo with orbiting SVG rings and floating badges -->
          <div class="flex justify-center lg:justify-end">
            <div class="relative">
              <svg class="absolute -inset-8" viewBox="0 0 300 300">
                <defs>
                  <radialGradient id="halo" cx="50%" cy="50%">
                    <stop offset="0%" stop-color="#93C5FD" stop-opacity="0.35"/>
                    <stop offset="100%" stop-color="#A78BFA" stop-opacity="0"/>
                  </radialGradient>
                </defs>
                <circle cx="150" cy="150" r="140" fill="url(#halo)"/>
              </svg>

              <div class="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white"
                   v-gsap.whenVisible.from="{ opacity: 0, scale: 0.92, y: 24, duration: 0.7, ease: 'power2.out' }"
                   v-gsap.to="{ y: -6, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }">
                <NuxtImg
                  src="/myimg.jpg"
                  alt="Mushtaq Ahmad - Frontend Developer"
                  width="400" height="400"
                  class="w-full h-full object-cover object-center"
                  loading="lazy"
                  sizes="(min-width:1024px) 384px, 320px"
                />
              </div>

              <svg class="absolute inset-0 pointer-events-none" viewBox="0 0 400 400">
                <defs>
                  <linearGradient id="ringGradA" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#60A5FA"/>
                    <stop offset="1" stop-color="#A78BFA"/>
                  </linearGradient>
                </defs>
                <g transform="translate(200,200)">
                  <circle r="170" fill="none" stroke="url(#ringGradA)" stroke-width="1.5" stroke-dasharray="8 12"
                          opacity="0.7"
                          v-gsap.to="{ rotate: 360, transformOrigin: 'center', duration: 18, repeat: -1, ease: 'none' }"/>
                  <circle r="145" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-dasharray="4 10"
                          v-gsap.to="{ rotate: -360, transformOrigin: 'center', duration: 24, repeat: -1, ease: 'none' }"/>
                </g>
              </svg>

              <div class="absolute -bottom-4 -left-4 px-4 py-2 rounded-full text-white shadow-lg"
                   style="background: linear-gradient(90deg,#3B82F6,#2563EB)"
                   v-gsap.whenVisible.from="{ opacity: 0, x: -16, duration: 0.6, ease: 'power2.out' }"
                   v-gsap.to="{ y: -4, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' }">
                <span class="text-sm font-semibold">Vue.js Expert</span>
              </div>
              <div class="absolute -top-4 -right-4 px-4 py-2 rounded-full text-white shadow-lg"
                   style="background: linear-gradient(90deg,#8B5CF6,#7C3AED)"
                   v-gsap.whenVisible.from="{ opacity: 0, x: 16, duration: 0.6, ease: 'power2.out', delay: 0.05 }"
                   v-gsap.to="{ y: -5, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut' }">
                <span class="text-sm font-semibold">Nuxt.js</span>
              </div>
              <div class="absolute top-1/2 -left-6 px-3 py-2 rounded-full text-white shadow-lg"
                   style="background: linear-gradient(90deg,#10B981,#059669)"
                   v-gsap.whenVisible.from="{ opacity: 0, x: -18, duration: 0.6, ease: 'power2.out', delay: 0.1 }"
                   v-gsap.to="{ y: -6, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }">
                <span class="text-sm font-semibold">React</span>
              </div>
            </div>
          </div>
          <!-- END: your original left + right sections -->

        </div>
      </div>
    </div>

    <!-- Audio element -->
    <audio ref="audioPlayer" preload="auto" loop>
      <source src="https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" type="audio/wav" />
    </audio>
  </div>
</template>

<style scoped>
/* keep styles minimal — GSAP does the animation work */
</style>
