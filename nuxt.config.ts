export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css', // your main Tailwind file
    configPath: 'tailwind.config.ts',     // custom config file
  },
})