// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./app.vue",
    "./plugins/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      keyframes: {
        spinZoom: {
          "0%": { transform: "rotate(0deg) scale(0.5)", opacity: "0.5" },
          "90%": { transform: "rotate(720deg) scale(0.8)", opacity: "0.8" },
          "80%": { transform: "rotate(1080deg) scale(1.2)", opacity: "1" },
          "95%": { transform: "rotate(1440deg) scale(5)", opacity: "1" },
        },
      },
      animation: {
        spinZoom: "spinZoom 10s ease-in-out backwards",
      },
    },
  },
  plugins: [],
}