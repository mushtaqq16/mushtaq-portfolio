<template>
  <section
    id="contact"
    class="relative overflow-hidden"
  >
    <!-- soft gradient bg -->
    <div class="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-purple-50"></div>
    <!-- decorative blobs -->
    <div class="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl"></div>
    <div class="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl"></div>

    <div class="container mx-auto px-6 py-20">
      <!-- header -->
      <div
        class="mx-auto max-w-2xl text-center will-change-transform"
        v-intersect
      >
        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
          <span class="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Contact Me
          </span>
        </h2>
        <p class="mt-3 text-gray-600">
          Feel free to reach out if you'd like to collaborate or just want to connect.
        </p>
      </div>

      <!-- card -->
      <div
        class="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-5"
      >
        <!-- form -->
        <div
          class="lg:col-span-3 rounded-2xl border border-white/60 bg-white/90 backdrop-blur-xl shadow-xl p-6 sm:p-8 will-change-transform"
          v-intersect
        >
          <form @submit.prevent="onSubmit" novalidate class="space-y-6">
            <!-- Name + Email in two cols on lg -->
            <div class="grid gap-6 sm:grid-cols-2">
              <!-- Name -->
              <div>
                <label class="block text-sm font-medium text-gray-700" for="name">Name</label>
                <div class="relative mt-1">
                  <input
                    id="name"
                    v-model.trim="form.name"
                    type="text"
                    placeholder="Your name"
                    class="peer w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
                    @blur="touch('name')"
                    :aria-invalid="!!errors.name"
                    :aria-describedby="errors.name ? 'name-error' : undefined"
                  />
                  <span
                    v-if="errors.name"
                    id="name-error"
                    class="mt-1 block text-xs text-red-600"
                  >
                    {{ errors.name }}
                  </span>
                </div>
              </div>

              <!-- Email -->
              <div>
                <label class="block text-sm font-medium text-gray-700" for="email">Email</label>
                <div class="relative mt-1">
                  <input
                    id="email"
                    v-model.trim="form.email"
                    type="email"
                    placeholder="you@example.com"
                    class="peer w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
                    @blur="touch('email')"
                    :aria-invalid="!!errors.email"
                    :aria-describedby="errors.email ? 'email-error' : undefined"
                  />
                  <span
                    v-if="errors.email"
                    id="email-error"
                    class="mt-1 block text-xs text-red-600"
                  >
                    {{ errors.email }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Message -->
            <div>
              <label class="block text-sm font-medium text-gray-700" for="message">Message</label>
              <div class="relative mt-1">
                <textarea
                  id="message"
                  v-model.trim="form.message"
                  rows="5"
                  placeholder="Your message..."
                  class="peer w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
                  @blur="touch('message')"
                  :aria-invalid="!!errors.message"
                  :aria-describedby="errors.message ? 'message-error' : undefined"
                ></textarea>
                <span
                  v-if="errors.message"
                  id="message-error"
                  class="mt-1 block text-xs text-red-600"
                >
                  {{ errors.message }}
                </span>
              </div>
            </div>

            <!-- submit -->
            <div class="flex items-center gap-3">
              <button
                type="submit"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-70"
                :disabled="loading"
              >
                <svg
                  v-if="loading"
                  class="h-5 w-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
                </svg>
                <span>{{ loading ? 'Sending...' : 'Send Message' }}</span>
              </button>

              <!-- alt: open mail -->
              <a
                :href="`mailto:${SOCIAL.email}?subject=Hello%20Mushtaq&body=Hi%20Mushtaq,%0D%0A%0D%0A`"
                class="text-sm font-medium text-indigo-600 hover:text-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 rounded-lg px-2 py-1"
              >
                Or open your email client
              </a>
            </div>
          </form>
        </div>

        <!-- social panel -->
        <div
          class="lg:col-span-2 rounded-2xl border border-white/60 bg-white/90 backdrop-blur-xl shadow-xl p-6 sm:p-8 will-change-transform"
          v-intersect
        >
          <h3 class="text-lg font-semibold text-gray-800">Connect</h3>
          <p class="mt-2 text-sm text-gray-600">
            I’m open to freelance and full-time opportunities.
          </p>

          <div class="mt-6 grid grid-cols-3 gap-4">
            <!-- GitHub -->
            <a
              :href="SOCIAL.github"
              target="_blank"
              rel="noopener"
              class="group flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30"
              aria-label="GitHub"
              :title="SOCIAL.github"
            >
              <GitHubIcon class="h-7 w-7 text-gray-700 transition group-hover:text-indigo-600" />
              <span class="mt-2 text-xs text-gray-600 group-hover:text-indigo-600">GitHub</span>
            </a>

            <!-- LinkedIn -->
            <a
              :href="SOCIAL.linkedin"
              target="_blank"
              rel="noopener"
              class="group flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30"
              aria-label="LinkedIn"
              :title="SOCIAL.linkedin"
            >
              <LinkedInIcon class="h-7 w-7 text-gray-700 transition group-hover:text-indigo-600" />
              <span class="mt-2 text-xs text-gray-600 group-hover:text-indigo-600">LinkedIn</span>
            </a>

            <!-- Email -->
            <a
              :href="`mailto:${SOCIAL.email}`"
              class="group flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30"
              aria-label="Email"
              :title="SOCIAL.email"
            >
              <MailIcon class="h-7 w-7 text-gray-700 transition group-hover:text-indigo-600" />
              <span class="mt-2 text-xs text-gray-600 group-hover:text-indigo-600">Email</span>
            </a>
          </div>

          <div class="mt-6">
            <a
              :href="`mailto:${SOCIAL.email}`"
              class="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- success toast -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="toast.show"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-50 rounded-xl bg-gray-900 text-white px-4 py-3 shadow-xl"
        role="status"
        aria-live="polite"
      >
        <div class="flex items-center gap-2">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1010 10A10.011 10.011 0 0012 2zm-1 15l-4-4 1.41-1.41L11 13.17l5.59-5.59L18 9z"/></svg>
          <span class="text-sm">{{ toast.message }}</span>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

/** Replace with your real links */
const SOCIAL = {
  github: 'https://github.com/mushtaqq16',
  linkedin: 'https://www.linkedin.com/in/mushtaq-ahmad-7511421b8',
  email: 'mushhtaq16@gmail.com',
}

/** form state */
const form = reactive({
  name: '',
  email: '',
  message: '',
})
const touched = reactive({ name: false, email: false, message: false })
const errors = reactive({ name: '', email: '', message: '' })
const loading = ref(false)
const toast = reactive({ show: false, message: '' })

function touch(field) {
  touched[field] = true
  validateField(field)
}
function validateField(field) {
  if (field === 'name') {
    errors.name = !form.name ? 'Please enter your name.' : ''
  }
  if (field === 'email') {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    errors.email = !form.email ? 'Please enter your email.' : (!ok ? 'Please enter a valid email.' : '')
  }
  if (field === 'message') {
    errors.message = !form.message ? 'Please enter a message.' : ''
  }
}
function validateAll() {
  ;['name','email','message'].forEach((f) => { touched[f] = true; validateField(f) })
  return !errors.name && !errors.email && !errors.message
}

async function onSubmit() {
  if (!validateAll()) return
  try {
    loading.value = true
    // Simulate async submit (replace with your API / email service)
    await new Promise(r => setTimeout(r, 900))

    // mailto fallback (optional): opens user's email client prefilled
    const subject = encodeURIComponent('New message from portfolio')
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )
    window.open(`mailto:${SOCIAL.email}?subject=${subject}&body=${body}`, '_blank')

    toast.message = 'Thanks! Your message is ready in your email client.'
    toast.show = true
    // reset form
    form.name = ''; form.email = ''; form.message = ''
    setTimeout(() => (toast.show = false), 3000)
  } catch (e) {
    toast.message = 'Oops, something went wrong. Please try again.'
    toast.show = true
    setTimeout(() => (toast.show = false), 3000)
  } finally {
    loading.value = false
  }
}

/**
 * Simple intersection directive for entrance animations
 * Adds translate+fade in when element scrolls into view
 */
const vIntersect = {
  mounted(el) {
    el.style.opacity = '0'
    el.style.transform = 'translateY(12px)'
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.transition = 'transform .5s cubic-bezier(.2,.7,.3,1), opacity .5s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
        obs.disconnect()
      }
    }, { threshold: 0.15 })
    obs.observe(el)
  },
}
defineExpose()
</script>

<script>
/** Inline icons so you don't need extra packages */
export default {
  directives: {
    intersect: {
      mounted(el, binding, vnode) {
        // reuse same logic as in <script setup> vIntersect
        el.style.opacity = '0'
        el.style.transform = 'translateY(12px)'
        const obs = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            el.style.transition = 'transform .5s cubic-bezier(.2,.7,.3,1), opacity .5s ease'
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
            obs.disconnect()
          }
        }, { threshold: 0.15 })
        obs.observe(el)
      }
    }
  },
  components: {
    GitHubIcon: {
      name: 'GitHubIcon',
      template: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.85 9.71.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.1-1.49-1.1-1.49-.9-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.64-1.36-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.25-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.18 9.18 0 0 1 5 0c1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.46.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.95-2.34 4.82-4.57 5.07.36.32.69.95.69 1.92 0 1.39-.01 2.51-.01 2.85 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" clip-rule="evenodd"/></svg>`
    },
    LinkedInIcon: {
      name: 'LinkedInIcon',
      template: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.1c.5-.9 1.8-2.3 3.9-2.3 4.2 0 5 2.8 5 6.5V24h-4v-6.7c0-1.6 0-3.7-2.2-3.7s-2.5 1.7-2.5 3.6V24h-4V8.5z"/></svg>`
    },
    MailIcon: {
      name: 'MailIcon',
      template: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6zm2 .5v.4l8 5 8-5v-.4H4zm16 2.1l-7.55 4.72a1.5 1.5 0 0 1-1.6 0L3.5 8.6V18h16.9V8.6z"/></svg>`
    }
  }
}
</script>

<style scoped>
/* optional: reduce motion for users who prefer it */
@media (prefers-reduced-motion: reduce) {
  [v-intersect] {
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
}
</style>
