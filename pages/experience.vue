<template>
  <section id="experience" class="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen">
    <div class="container mx-auto py-20 px-6 relative">
      <!-- Floating Background Elements -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-20 left-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" />
        <div class="absolute top-40 right-10 w-40 h-40 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float delay-200" />
        <div class="absolute bottom-20 left-1/4 w-36 h-36 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float delay-400" />
      </div>

      <!-- Section Title -->
      <div class="text-center mb-16 animate-bounce-in">
        <h2 class="text-5xl font-extrabold text-gray-800 mb-4">
          <span class="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient-flow">
            Work Experience
          </span>
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded-full animate-pulse" />
      </div>

      <div class="space-y-12">
        <!-- Tubers Technologies -->
        <div class="animate-slide-in-left delay-100">
          <div class="relative group glass shadow-2xl rounded-3xl p-10 border border-white/20 interactive-card card-hover animate-pulse-glow">
            <!-- Decorative corner elements -->
            <div class="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-br-3xl" />
            <div class="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-purple-500/20 to-pink-500/20 rounded-tl-3xl" />

            <div class="flex items-start gap-6 mb-6">
              <div
                class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg transform transition-all duration-300 hover:scale-110 icon-spin"
                aria-hidden="true"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-3xl font-bold text-indigo-600 mb-2">Frontend Developer</h3>
                <p class="text-gray-600 font-semibold text-lg">Tubers Technologies</p>
                <p class="text-gray-500">📍 Islamabad, Pakistan</p>
                <div class="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-indigo-100 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span class="text-indigo-700 font-medium text-sm">Sep 2024 – Jun 2025</span>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <div class="animate-fade-in-up delay-200 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-indigo-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Developed responsive web and mobile applications using Vue, Nuxt, React and React Native</span>
                </div>
              </div>

              <div class="animate-fade-in-up delay-300 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-purple-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Collaborated with cross-functional teams to implement UI/UX designs</span>
                </div>
              </div>

              <div class="animate-fade-in-up delay-400 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-pink-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Wrote clean, reusable code and optimized components for maximum performance</span>
                </div>
              </div>

              <div class="animate-fade-in-up delay-500 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Integrated RESTful APIs ensuring seamless user experiences</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Google Developer Student Club -->
        <div class="animate-slide-in-right delay-200">
          <div class="relative group glass shadow-2xl rounded-3xl p-10 border border-white/20 interactive-card card-hover">
            <!-- Decorative corner elements -->
            <div class="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-green-500/20 to-emerald-500/20 rounded-bl-3xl" />
            <div class="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 rounded-tr-3xl" />

            <div class="flex items-start gap-6 mb-6">
              <div
                class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg transform transition-all duration-300 hover:scale-110 icon-spin"
                aria-hidden="true"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-3xl font-bold text-green-600 mb-2">Google Developer Student Club</h3>
                <p class="text-gray-600 font-semibold text-lg">COMSATS Abbottabad</p>
                <p class="text-gray-500">🎓 Student Leadership Role</p>
                <div class="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-green-100 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span class="text-green-700 font-medium text-sm">Mar 2022 – Jun 2024</span>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <div class="animate-fade-in-up delay-300 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-green-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Organized workshops and hackathons on web development and React</span>
                </div>
              </div>

              <div class="animate-fade-in-up delay-400 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Mentored students in frontend development technologies</span>
                </div>
              </div>

              <div class="animate-fade-in-up delay-500 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-teal-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Managed tech events, increasing student participation</span>
                </div>
              </div>

              <div class="animate-fade-in-up delay-600 p-4 bg-white/50 rounded-xl">
                <div class="flex items-center gap-3 mb-2">
                  <div class="w-2 h-2 bg-cyan-500 rounded-full" />
                  <span class="text-gray-800 font-medium">Provided technical guidance in Q&A sessions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- References Section -->
    <div id="references" class="container mx-auto py-20 px-6 relative">
      <!-- Section Title -->
      <div class="text-center mb-16 animate-bounce-in delay-300">
        <h2 class="text-5xl font-extrabold text-gray-800 mb-4">
          <span class="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent animate-gradient-flow">
            Professional References
          </span>
        </h2>
        <div class="w-24 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto rounded-full animate-pulse" />
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <!-- Reference 1 - Zakir Ullah -->
        <div class="animate-slide-in-left delay-400">
          <div class="relative group glass shadow-2xl rounded-3xl p-8 border border-white/20 interactive-card card-hover animate-pulse-glow">
            <!-- Profile Icon -->
            <div class="flex items-center gap-4 mb-6">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg transform transition-all duration-300 hover:scale-110" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h3 class="text-2xl font-bold text-blue-600">Zakir Ullah</h3>
                <p class="text-gray-600 font-semibold">Managing Director</p>
                <p class="text-gray-500">Tubers Technologies</p>
              </div>
            </div>

            <!-- Contact Information -->
            <div class="space-y-4">
              <button type="button" class="flex w-full items-center gap-3 p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-colors cursor-pointer copyable" :data-copy="'+447756935800'">
                <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span class="text-gray-700 font-medium">+447756935800</span>
              </button>

              <button type="button" class="flex w-full items-center gap-3 p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-colors cursor-pointer copyable" :data-copy="'jackmartin7717@gmail.com'">
                <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span class="text-gray-700 font-medium">jackmartin7717@gmail.com</span>
              </button>
            </div>

            <!-- Badge -->
            <div class="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full text-sm font-medium shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Professional Reference
            </div>
          </div>
        </div>

        <!-- Reference 2 - Muhammad Ibtisam Gul -->
        <div class="animate-slide-in-right delay-500">
          <div class="relative group glass shadow-2xl rounded-3xl p-8 border border-white/20 interactive-card card-hover">
            <!-- Profile Icon -->
            <div class="flex items-center gap-4 mb-6">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg transform transition-all duration-300 hover:scale-110" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              <div>
                <h3 class="text-2xl font-bold text-purple-600">Muhammad Ibtisam Gul</h3>
                <p class="text-gray-600 font-semibold">Professor</p>
                <p class="text-gray-500">COMSATS University Islamabad</p>
              </div>
            </div>

            <!-- Contact Information -->
            <div class="space-y-4">
              <button type="button" class="flex w-full items-center gap-3 p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-colors cursor-pointer copyable" :data-copy="'+92-992-383591-5'">
                <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span class="text-gray-700 font-medium">+92-992-383591-5</span>
              </button>

              <button type="button" class="flex w-full items-center gap-3 p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-colors cursor-pointer copyable" :data-copy="'ibtisamgull@cuiatd.edu.pk'">
                <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span class="text-gray-700 font-medium">ibtisamgull@cuiatd.edu.pk</span>
              </button>
            </div>

            <!-- Badge -->
            <div class="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
              Academic Reference
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { useHead } from '#imports'

useHead({
  title: 'Enhanced Work Experience & References',
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
    { charset: 'utf-8' }
  ]
})

function handleCopyClick(e: Event) {
  const target = e.currentTarget as HTMLElement | null
  if (!target) return
  const value = target.getAttribute('data-copy') || target.querySelector('span')?.textContent || ''
  if (!value) return
  navigator.clipboard.writeText(value).then(() => {
    target.classList.add('bg-green-200')
    window.setTimeout(() => target.classList.remove('bg-green-200'), 500)
  }).catch(() => {})
}

function handleScrollParallax() {
  const scrolled = window.scrollY
  const parallaxElements = document.querySelectorAll<HTMLElement>('.animate-float')
  parallaxElements.forEach((el, index) => {
    const speed = 0.5 + index * 0.1
    el.style.transform = `translateY(${scrolled * speed}px)`
  })
}

onMounted(() => {
  // Attach copy handlers
  document.querySelectorAll<HTMLElement>('.copyable').forEach(el => {
    el.addEventListener('click', handleCopyClick)
  })

  // Parallax effect
  window.addEventListener('scroll', handleScrollParallax, { passive: true })
})

onBeforeUnmount(() => {
  document.querySelectorAll<HTMLElement>('.copyable').forEach(el => {
    el.removeEventListener('click', handleCopyClick)
  })
  window.removeEventListener('scroll', handleScrollParallax)
})
</script>

<style scoped>
/* Custom animations */
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slide-in-left {
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes slide-in-right {
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes bounce-in {
  0% { opacity: 0; transform: scale(0.3); }
  50% { opacity: 1; transform: scale(1.05); }
  70% { transform: scale(0.95); }
  100% { opacity: 1; transform: scale(1); }
}

@keyframes gradient-flow {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 4px 20px rgba(99, 102, 241, 0.3); }
  50% { box-shadow: 0 8px 40px rgba(99, 102, 241, 0.5); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.animate-fade-in-up { animation: fade-in-up 0.9s ease forwards; opacity: 0; }
.animate-slide-in-left { animation: slide-in-left 0.8s ease forwards; opacity: 0; }
.animate-slide-in-right { animation: slide-in-right 0.8s ease forwards; opacity: 0; }
.animate-bounce-in { animation: bounce-in 1s ease forwards; opacity: 0; }
.animate-gradient-flow { background-size: 200% 200%; animation: gradient-flow 6s ease-in-out infinite; }
.animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
.animate-float { animation: float 3s ease-in-out infinite; }

/* Hover effects */
.card-hover:hover { transform: translateY(-8px) rotateX(2deg); box-shadow: 0 20px 40px rgba(0,0,0,0.15); }
.icon-spin:hover { transform: rotate(360deg); }

/* Staggered animations */
.delay-100 { animation-delay: 0.1s; }
.delay-200 { animation-delay: 0.2s; }
.delay-300 { animation-delay: 0.3s; }
.delay-400 { animation-delay: 0.4s; }
.delay-500 { animation-delay: 0.5s; }
.delay-600 { animation-delay: 0.6s; }

/* Glassmorphism */
.glass { backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); background: rgba(255, 255, 255, 0.8); }

/* Interactive */
.interactive-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.interactive-card:hover { transform: translateY(-5px) scale(1.02); }
.interactive-card:active { transform: translateY(-2px) scale(1.01); }
</style>
