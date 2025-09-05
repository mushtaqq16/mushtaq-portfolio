<template>
  <section id="education" class="relative overflow-hidden min-h-screen">
    <!-- University background image with overlay -->
    <div class="absolute inset-0 -z-10">
      <div class="absolute inset-0 bg-gradient-to-br from-indigo-50/95 via-white/90 to-purple-50/95"></div>
      <img
        src="/uni.png"
        alt="COMSATS University Background"
        class="w-full h-full object-cover opacity-10"
      />
    </div>

    <!-- Animated background elements -->
    <div class="absolute inset-0 -z-10 pointer-events-none">
      <!-- Floating geometric shapes -->
      <div class="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-2xl animate-float-slow"></div>
      <div class="absolute top-1/2 right-20 w-40 h-40 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-2xl animate-float-slow" style="animation-delay: -2s"></div>
      <div class="absolute bottom-32 left-1/4 w-36 h-36 bg-gradient-to-br from-blue-200/30 to-indigo-200/30 rounded-full blur-2xl animate-float-slow" style="animation-delay: -4s"></div>
      
      <!-- Animated particles -->
      <div v-for="n in 15" :key="n" 
           class="absolute w-2 h-2 bg-indigo-300/40 rounded-full animate-float-particle"
           :style="getParticleStyle(n)">
      </div>
    </div>

    <div class="container mx-auto py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <!-- Enhanced header with animations -->
      <div class="mx-auto max-w-4xl text-center mb-16" v-intersect="{ class: 'animate-fade-in-up' }">
        <div class="inline-flex items-center justify-center p-2 mb-4 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full">
          <CapIcon class="h-8 w-8 text-indigo-600" />
        </div>
        <h2 class="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4">
          <span class="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient-flow">
            My Education
          </span>
        </h2>
        <p class="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Building strong foundations in software engineering with hands-on experience in modern technologies.
        </p>
        <!-- Animated underline -->
        <div class="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-6 rounded-full animate-scale-in"></div>
      </div>

      <!-- Enhanced content layout -->
      <div class="max-w-7xl mx-auto">
        <!-- Main degree section -->
        <div class="mb-12" v-intersect="{ class: 'animate-slide-in-left' }">
          <div class="relative group">
            <!-- Glow effect -->
            <div class="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            
            <div class="relative bg-white/80 backdrop-blur-xl rounded-3xl border border-white/60 shadow-2xl p-6 sm:p-8 lg:p-10">
              <div class="flex flex-col lg:flex-row lg:items-start gap-6">
                <!-- Icon and basic info -->
                <div class="flex items-start gap-4">
                  <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-xl transform group-hover:scale-110 transition-all duration-300">
                    <CapIcon class="h-8 w-8" />
                  </div>
                  <div class="flex-1">
                    <h3 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors">
                      Bachelor of Software Engineering
                    </h3>
                    <div class="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
                      <p class="text-indigo-600 font-semibold">COMSATS University, Pakistan</p>
                      <span class="hidden sm:inline text-gray-400">•</span>
                      <p class="text-gray-600">Graduated 2024</p>
                    </div>
                    <p class="text-gray-700 text-lg leading-relaxed"
                           v-gsap.whenVisible.animateText="{
                           split: 'chars',
                           opacity: 0,
                           duration: 0.001,
                           stagger: { each: 0.06 }, // slower, chunkier typing
                           ease: 'none'
                          }">
                      Specialized in modern software engineering practices with comprehensive training in 
                      full-stack development, mobile applications, and user experience design. 
                      Built multiple real-world projects using cutting-edge technologies.
                    </p>
                  </div>
                </div>
              </div>

              <!-- Enhanced subjects grid -->
              <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Programming & Development -->
                <div class="group/subject" v-intersect="{ class: 'animate-fade-in-up', delay: 200 }">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                      <CodeIcon class="h-5 w-5 text-white" />
                    </div>
                    <h4 class="text-lg font-bold text-gray-800 group-hover/subject:text-indigo-700 transition-colors">
                      Programming & Development
                    </h4>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <Chip v-for="(s, index) in subjects.dev" :key="s" :label="s" :delay="index * 100" />
                  </div>
                </div>

                <!-- Software Engineering -->
                <div class="group/subject" v-intersect="{ class: 'animate-fade-in-up', delay: 300 }">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
                      <CogIcon class="h-5 w-5 text-white" />
                    </div>
                    <h4 class="text-lg font-bold text-gray-800 group-hover/subject:text-purple-700 transition-colors">
                      Software Engineering
                    </h4>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <Chip v-for="(s, index) in subjects.se" :key="s" :label="s" :delay="index * 100" />
                  </div>
                </div>

                <!-- Databases & Systems -->
                <div class="group/subject" v-intersect="{ class: 'animate-fade-in-up', delay: 400 }">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                      <DatabaseIcon class="h-5 w-5 text-white" />
                    </div>
                    <h4 class="text-lg font-bold text-gray-800 group-hover/subject:text-green-700 transition-colors">
                      Databases & Systems
                    </h4>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <Chip v-for="(s, index) in subjects.systems" :key="s" :label="s" :delay="index * 100" />
                  </div>
                </div>

                <!-- Design & Interaction -->
                <div class="group/subject" v-intersect="{ class: 'animate-fade-in-up', delay: 500 }">
                  <div class="flex items-center gap-3 mb-4">
                    <div class="p-2 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                      <PaletteIcon class="h-5 w-5 text-white" />
                    </div>
                    <h4 class="text-lg font-bold text-gray-800 group-hover/subject:text-orange-700 transition-colors">
                      Design & Interaction
                    </h4>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <Chip v-for="(s, index) in subjects.design" :key="s" :label="s" :delay="index * 100" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Certifications and achievements -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Certifications -->
          <div v-intersect="{ class: 'animate-slide-in-left' }">
            <div class="relative group h-full">
              <div class="absolute -inset-1 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div class="relative bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl p-6 sm:p-8 h-full">
                <div class="flex items-center gap-4 mb-6">
                  <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-blue-600 text-white shadow-lg">
                    <BadgeIcon class="h-6 w-6" />
                  </div>
                  <h3 class="text-xl sm:text-2xl font-bold text-gray-900">Certifications</h3>
                </div>
                <div class="space-y-4">
                  <CertificationItem 
                    v-for="(cert, index) in certifications" 
                    :key="index"
                    :title="cert.title" 
                    :provider="cert.provider"
                    :delay="index * 150"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Skills highlight -->
          <div v-intersect="{ class: 'animate-slide-in-right' }">
            <div class="relative group h-full">
              <div class="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div class="relative bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl p-6 sm:p-8 h-full">
                <div class="flex items-center gap-4 mb-6">
                  <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-lg">
                    <StarIcon class="h-6 w-6" />
                  </div>
                  <h3 class="text-xl sm:text-2xl font-bold text-gray-900">Key Achievements</h3>
                </div>
                <div class="space-y-4">
                  <AchievementItem 
                    v-for="(achievement, index) in achievements" 
                    :key="index"
                    :text="achievement"
                    :delay="index * 150"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

       
        <!-- University info footer -->
<div class="mt-12 text-center" v-intersect="{ class: 'animate-fade-in-up' }">
  <a 
    href="https://www.cuiatd.edu.pk/" 
    target="_blank" 
    rel="noopener noreferrer"
    class="inline-flex items-center gap-3 px-6 py-3 bg-white/70 backdrop-blur-sm rounded-full border border-white/60 shadow-lg hover:scale-105 transition-transform"
  >
    <img src="/uni.png" alt="COMSATS" class="w-8 h-8 rounded-full object-cover" />
    <span class="text-gray-700 font-medium">COMSATS University, Abbottabad Campus</span>
  </a>
</div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// Subject groups
const subjects = {
  dev: [
    'Object-Oriented Programming (OOP)',
    'Data Structures & Algorithms',
    'Web Development',
    'Mobile App Development',
  ],
  se: [
    'Software Engineering Principles',
    'Software Project Management',
    'Software Quality Assurance',
  ],
  systems: [
    'Database Systems',
    'Operating Systems',
    'Computer Networks',
  ],
  design: [
    'Human–Computer Interaction (HCI)',
    'UI/UX Design',
  ],
}

// Certifications data
const certifications = [
  { title: 'Frontend Development', provider: 'FreeCodeCamp' },
  { title: 'React Native Mobile Apps', provider: 'Udemy' },
  { title: 'JavaScript Algorithms & Data Structures', provider: 'FCC' },
]

// Achievements data
const achievements = [
  'Built 15+ full-stack web applications',
  'Specialized in Vue.js and Nuxt.js frameworks',
  'Strong foundation in software architecture',
  'Experience with modern development tools'
]

// Generate particle styles
const getParticleStyle = (index) => {
  return {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 10}s`,
    animationDuration: `${8 + Math.random() * 4}s`,
  }
}
</script>

<script>
export default {
  directives: {
    intersect: {
      mounted(el, binding) {
        el.style.opacity = '0'
        el.style.transform = 'translateY(30px)'
        
        const options = binding.value || {}
        const className = options.class || 'animate-fade-in-up'
        const delay = options.delay || 0
        
        const obs = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.add(className)
            }, delay)
            obs.disconnect()
          }
        }, { threshold: 0.1 })
        
        obs.observe(el)
      }
    }
  },
  components: {
    Chip: {
      props: { 
        label: { type: String, required: true },
        delay: { type: Number, default: 0 }
      },
      template: `
        <span
          class="inline-flex items-center gap-2 rounded-full border border-gray-200/60 bg-white/90 backdrop-blur-sm px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-indigo-300 animate-chip-in"
          :style="{ animationDelay: delay + 'ms' }"
        >
          <span class="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></span>
          {{ label }}
        </span>
      `
    },
    CertificationItem: {
      props: { 
        title: String, 
        provider: String,
        delay: { type: Number, default: 0 }
      },
      template: `
        <div class="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50/50 transition-colors animate-fade-in-up" :style="{ animationDelay: delay + 'ms' }">
          <div class="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex-shrink-0"></div>
          <div>
            <p class="font-semibold text-gray-900">{{ title }}</p>
            <p class="text-sm text-gray-600">{{ provider }}</p>
          </div>
        </div>
      `
    },
    AchievementItem: {
      props: { 
        text: String,
        delay: { type: Number, default: 0 }
      },
      template: `
        <div class="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50/50 transition-colors animate-fade-in-up" :style="{ animationDelay: delay + 'ms' }">
          <div class="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex-shrink-0"></div>
          <p class="text-gray-700 font-medium">{{ text }}</p>
        </div>
      `
    },
    // Icon components
    CapIcon: { template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 1 7l11 5 9-4.09V17h2V7L12 2zm-7 9.91V15l7 3 7-3v-3.09l-7 3-7-3z"/></svg>` },
    BadgeIcon: { template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 5H7a3 3 0 0 0-3 3v6a5 5 0 0 0 3.6 4.8l4.4 1.47 4.4-1.47A5 5 0 0 0 20 14V8a3 3 0 0 0-3-3zm-7.5 9.5 2-2 1 1 2.5-2.5L17 12l-4.5 4.5-1-1-2 2-1.5-1.5z"/></svg>` },
    CodeIcon: { template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>` },
    CogIcon: { template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 12c0-.865.11-1.703.316-2.504A3 3 0 0 0 4.99 4.867l.212.212a1 1 0 0 1 0 1.414A7.004 7.004 0 0 0 12 19c1.85 0 3.544-.718 4.798-1.895a1 1 0 0 1 1.414 0l.212.212a3 3 0 0 0 4.629-2.674A9.004 9.004 0 0 1 2 12z"/></svg>` },
    DatabaseIcon: { template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4zM4 9v3c0 2.21 3.58 4 8 4s8-1.79 8-4V9c0 2.21-3.58 4-8 4s-8-1.79-8-4zm0 5v3c0 2.21 3.58 4 8 4s8-1.79 8-4v-3c0 2.21-3.58 4-8 4s-8-1.79-8-4z"/></svg>` },
    PaletteIcon: { template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9 0 4.97 4.03 9 9 9a1.5 1.5 0 0 0 1.5-1.5c0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99a1.5 1.5 0 0 1 1.5-1.5H16c2.76 0 5-2.24 5-5 0-5.14-4.03-9-9-9zM6.5 12a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM9.5 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm2.5 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>` },
    StarIcon: { template: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>` }
  }
}
</script>

<style scoped>
/* Enhanced animations */
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scale-in {
  from {
    opacity: 0;
    transform: scaleX(0);
  }
  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

@keyframes chip-in {
  from {
    opacity: 0;
    transform: scale(0.8) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(120deg); }
  66% { transform: translateY(10px) rotate(240deg); }
}

@keyframes float-particle {
  0%, 100% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.4; }
  50% { transform: translateY(-30px) translateX(15px) scale(1.2); opacity: 0.8; }
}

@keyframes gradient-flow {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* Animation classes */
.animate-fade-in-up {
  animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

.animate-slide-in-left {
  animation: slide-in-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

.animate-slide-in-right {
  animation: slide-in-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

.animate-scale-in {
  animation: scale-in 1s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.5s;
  opacity: 0;
}

.animate-chip-in {
  animation: chip-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  opacity: 0;
}

.animate-float-slow {
  animation: float-slow 8s ease-in-out infinite;
}

.animate-float-particle {
  animation: float-particle 12s ease-in-out infinite;
}

.animate-gradient-flow {
  background-size: 200% 200%;
  animation: gradient-flow 6s ease-in-out infinite;
}

/* Responsive improvements */
@media (max-width: 640px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
  
  .animate-slide-in-left,
  .animate-slide-in-right {
    animation-name: fade-in-up;
  }
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>