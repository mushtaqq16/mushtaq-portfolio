<template>
  <section class="container mx-auto px-6 py-20 max-w-7xl">
    <!-- Heading -->
    <h2
      class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 text-center tracking-tight animate-fade-in"
    >
      <span class="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600">About Me</span>
    </h2>

    <!-- Description -->
    <p
      class="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed mb-12 max-w-4xl mx-auto text-center animate-slide-up"
    >
      I'm <span class="font-semibold text-gray-900">Mushtaq Ahmad</span>, a passionate
      <span class="text-indigo-600 font-semibold">Software Engineer</span> from Pakistan.
      I love building responsive, dynamic, and user-friendly web applications using
      <span class="font-semibold">Vue.js, Nuxt.js, Tailwind CSS, and JavaScript</span>.
    </p>

    <!-- Subheading -->
    <h3
      class="text-2xl sm:text-3xl font-semibold text-gray-800 mb-8 text-center animate-fade-in"
    >
      Skills
    </h3>

    <!-- Skills Grid -->
    <TransitionGroup
      name="skill"
      tag="ul"
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10"
    >
      <li
        v-for="(skill, index) in skills"
        :key="skill.name"
        class="bg-white/80 backdrop-blur rounded-3xl p-8 sm:p-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 transform transition duration-500 ease-out text-center font-medium group border border-gray-100 relative overflow-hidden cursor-pointer"
        :style="{ animationDelay: `${index * 90}ms` }"
      >
        <a :href="skill.link" target="_blank" rel="noopener noreferrer" class="block focus:outline-none">
          <!-- Glow on hover -->
          <span class="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-indigo-50 via-fuchsia-50 to-transparent"></span>

          <!-- Bigger, responsive logo -->
          <div class="mx-auto mb-6 sm:mb-8 flex items-center justify-center">
            <img
              :src="skill.logo"
              :alt="skill.name"
              loading="lazy"
              class="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 object-contain transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 will-change-transform"
            />
          </div>
          <span class="block text-lg sm:text-xl md:text-2xl text-gray-800">
            {{ skill.name }}
          </span>

          <!-- Floating accent badge -->
          <span class="absolute -right-6 -top-6 size-20 sm:size-24 rounded-full bg-indigo-500/10 blur-xl group-hover:bg-indigo-500/20 transition"></span>
        </a>
      </li>
    </TransitionGroup>

    <!-- CTA (optional) -->
    <div class="text-center mt-16">
      <a
        href="#contact"
        class="inline-flex items-center justify-center px-8 py-4 rounded-2xl text-lg sm:text-xl font-semibold bg-gray-900 text-white shadow hover:shadow-xl hover:-translate-y-0.5 transition focus:outline-none focus:ring-4 focus:ring-gray-300"
      >
        Let’s build something great
      </a>
    </div>
  </section>
</template>

<script setup>
const skills = [
  { name: 'Vue.js', logo: '/images/vue.png', link: 'https://vuejs.org/' },
  { name: 'Nuxt.js', logo: '/images/nuxt.png', link: 'https://nuxt.com/' },
  { name: 'Tailwind CSS', logo: '/images/tailwind.png', link: 'https://tailwindcss.com/' },
  { name: 'JavaScript', logo: '/images/js.png', link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'TypeScript', logo: '/images/ts.png', link: 'https://www.typescriptlang.org/' },
  { name: 'Node.js', logo: '/images/node.png', link: 'https://nodejs.org/' },
  { name: 'Git & GitHub', logo: '/images/git.png', link: 'https://github.com/' },
  { name: 'REST APIs', logo: '/images/api.png', link: 'https://restfulapi.net/' },
]
</script>

<style scoped>
/* ===== Animations ===== */
@keyframes fade-in {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slide-up {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes pop {
  0% { opacity: 0; transform: scale(0.92); }
  100% { opacity: 1; transform: scale(1); }
}

/* TransitionGroup for skill cards */
.skill-enter-from { opacity: 0; transform: translateY(16px) scale(0.96); }
.skill-enter-active { transition: all .5s cubic-bezier(.22,.61,.36,1); }
.skill-enter-to { opacity: 1; transform: translateY(0) scale(1); }

/* Utility classes to trigger keyframes */
.animate-fade-in { animation: fade-in .9s ease forwards; }
.animate-slide-up { animation: slide-up 1s ease forwards; }
.animate-pop { animation: pop .5s ease forwards; }

/* Subtle floating for logos (reduced motion respected) */
@media (prefers-reduced-motion: no-preference) {
  li:hover img { animation: float 3s ease-in-out infinite; }
  @keyframes float {
    0%, 100% { transform: translateY(0) rotate(6deg) scale(1.08); }
    50% { transform: translateY(-6px) rotate(3deg) scale(1.12); }
  }
}

/* Better focus visibility */
li:focus-within, li:focus { outline: none; box-shadow: 0 0 0 4px rgba(99,102,241,0.25); }
</style>
