<template>
  <section id="experience" class="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen">
    <div class="container mx-auto py-20 px-6 relative">

      <!-- Floating Background Elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          class="absolute top-20 left-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          v-gsap.from="{ opacity: 0, scale: 0, duration: 1, ease: 'back.out(1.7)' }"
        />
        <div
          class="absolute top-40 right-10 w-40 h-40 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          v-gsap.from="{ opacity: 0, y: -50, duration: 1.2, delay: 0.3, ease: 'power2.out' }"
        />
        <div
          class="absolute bottom-20 left-1/4 w-36 h-36 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
          v-gsap.from="{ opacity: 0, x: -50, duration: 1.2, delay: 0.6, ease: 'power2.out' }"
        />
      </div>

      <!-- Section Title -->
      <div class="text-center mb-16"
           v-gsap.from="{ opacity: 0, scale: 0.5, y: -50, duration: 1, ease: 'elastic.out(1,0.5)' }">
        <h2 class="text-5xl font-extrabold text-gray-800 mb-4">
          <span class="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Work Experience
          </span>
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full"
             v-gsap.from="{ opacity: 0, scaleX: 0, transformOrigin: 'left center', duration: 0.8, delay: 0.5 }"/>
      </div>

      <!-- Tubers Technologies -->
      <div v-gsap.from="{ opacity: 0, x: -100, duration: 1, ease: 'power3.out' }">
        <div class="relative group glass shadow-2xl rounded-3xl p-10 border border-white/20">
          <div class="flex items-start gap-6 mb-6">
            <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg"
                 v-gsap.from="{ rotation: -180, scale: 0, duration: 1.2, ease: 'back.out(1.7)' }">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <div class="flex-1">
              <h3 class="text-3xl font-bold text-indigo-600 mb-2"
                  v-gsap.from="{ opacity: 0, y: 30, duration: 0.6, delay: 0.3 }">Frontend Developer</h3>
              <p class="text-gray-600 font-semibold text-lg"
                 v-gsap.from="{ opacity: 0, x: -30, duration: 0.6, delay: 0.5 }">Tubers Technologies</p>
              <p class="text-gray-500"
                 v-gsap.from="{ opacity: 0, x: -30, duration: 0.6, delay: 0.7 }">📍 Islamabad, Pakistan</p>
            </div>
          </div>

          <!-- Responsibilities -->
          <div class="space-y-4"
               v-gsap.stagger.from="{ opacity: 0, y: 30, duration: 0.5, stagger: 0.2, delay: 0.8 }">
            <div class="p-4 bg-white/50 rounded-xl">Developed responsive apps in Vue, Nuxt, React, React Native</div>
            <div class="p-4 bg-white/50 rounded-xl">Collaborated with cross-functional teams</div>
            <div class="p-4 bg-white/50 rounded-xl">Wrote clean, reusable code for performance</div>
            <div class="p-4 bg-white/50 rounded-xl" >Integrated RESTful APIs seamlessly</div>
          </div>
        </div>
      </div>

      <!-- Google Developer Student Club -->
      <div v-gsap.from="{ opacity: 0, x: 100, duration: 1, ease: 'power3.out', delay: 0.4 }">
        <div class="relative group glass shadow-2xl rounded-3xl p-10 border border-white/20 mt-12">
          <div class="flex items-start gap-6 mb-6">
            <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg"
                 v-gsap.from="{ rotation: 180, scale: 0, duration: 1.2, ease: 'back.out(1.7)' }">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13..." />
              </svg>
            </div>
            <div class="flex-1">
              <h3 class="text-3xl font-bold text-green-600 mb-2"
                  v-gsap.from="{ opacity: 0, y: 30, duration: 0.6, delay: 0.3 }">Google Developer Student Club</h3>
              <p class="text-gray-600 font-semibold text-lg"
                 v-gsap.from="{ opacity: 0, x: -30, duration: 0.6, delay: 0.5 }">COMSATS Abbottabad</p>
              <p class="text-gray-500"
                 v-gsap.from="{ opacity: 0, x: -30, duration: 0.6, delay: 0.7 }">🎓 Student Leadership Role</p>
            </div>
          </div>

          <!-- Responsibilities -->
         <ul 
  class="space-y-4 list-disc list-inside text-gray-800 font-medium"
  v-gsap.whenVisible.stagger.from="{
    duration: 0.8,
    ease: 'power2.out',
    stagger: 0.2,
    opacity: 0,
    x: -20
  }"
>
  <li v-gsap.animateText="{ duration: 1.2, stagger: 0.03 }">
    Organized workshops & hackathons
  </li>
  <li v-gsap.animateText="{ duration: 1.2, stagger: 0.03 }">
    Mentored students in frontend tech
  </li>
  <li v-gsap.animateText="{ duration: 1.2, stagger: 0.03 }">
    Managed tech events with high participation
  </li>
  <li v-gsap.animateText="{ duration: 1.2, stagger: 0.03 }">
    Provided technical guidance in Q&A
  </li>
</ul>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { useHead } from '#imports'

useHead({
  title: 'Experience with GSAP Animations',
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1.0' }]
})
</script>

<style scoped>
.glass {
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  background: rgba(255, 255, 255, 0.8);
}
</style>
