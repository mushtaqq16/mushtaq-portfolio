<template>
  <section class="container mx-auto px-6 py-20 max-w-7xl">
    <!-- Heading -->
    <h2
      class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 text-center tracking-tight"
      v-gsap.whenVisible.from="{ opacity: 0, y: -30, duration: 0.8, ease: 'power3.out' }"
    >
      <span
        class="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600"
      >
        About Me
      </span>
    </h2>

    <!-- Description -->
    
<p class="font-index italic text-2xl font-bold  text-center linear-wipe-hero ">
     I'm <span class="font-semibold text-gray-900">Mushtaq Ahmad</span>, a passionate
  <span class="text-indigo-600 font-semibold">Software Engineer</span> from Pakistan.
  I love building responsive, dynamic, and user-friendly web applications using
  <span class="font-semibold">Vue.js, Nuxt.js, Tailwind CSS, and JavaScript</span>.
  </p>


    <!-- Subheading -->
    <h3
      class="text-2xl sm:text-3xl font-semibold text-gray-800 mb-8 mt-4 text-center bg-white"
      
    >
      Skills
    </h3>

    <!-- Skills Grid -->
    <ul
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      <li
        v-for="(skill, index) in skills"
        :key="skill.name"
        class="bg-white/80 backdrop-blur rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer group relative overflow-hidden text-center"
        v-gsap.to="{ y: -6, repeat: -1, yoyo: true, duration: 2, ease: 'sine.inOut' }"
      >
        <!-- Logo -->
        <NuxtImg
          :src="skill.logo"
          :alt="skill.name"
          class="w-24 h-24 mx-auto mb-6 object-contain transform transition-transform duration-500 group-hover:scale-110"
        />

        <!-- Name -->
        <span
          class="block text-xl font-semibold text-gray-800"
          v-gsap.from="{ opacity: 0, y: 20, duration: 0.6, delay: index * 0.1 }"
        >
          {{ skill.name }}
        </span>
      </li>
    </ul>

    <!-- CTA -->
    <div
      class="text-center mt-16"
      v-gsap.whenVisible.from="{ opacity: 0, y: 40, duration: 0.8, ease: 'power3.out', delay: 0.5 }"
    >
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
  { name: 'REST APIs', logo: '/images/api.png', link: 'https://restfulapi.net/' }
]
</script>
<style scoped>
.linear-wipe-hero {
  background: linear-gradient(
    to right,
    #10109f 20%,
    #ac2323 40%,
    #4f030a 60%,
    #000000 80%
  );
  background-size: 200% auto;
  color: transparent;             /* ensure text shows the gradient only */
  -webkit-background-clip: text;
  background-clip: text;
  animation: shine 10s linear infinite;
}

@keyframes shine {
  to { background-position: 200% center; }
}
</style>
