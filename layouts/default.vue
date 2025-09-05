<template>
  <div id="smooth-wrapper">
    <div id="smooth-content">

      <!-- 🔵 Background 3D layers (behind everything) -->
      <ClientOnly>
        <!-- Tree behind Bee -->
        <Tree class="fixed inset-0 z-0 pointer-events-none" />
        <!-- Bee above Tree but still behind UI -->
        <Bee  class="fixed inset-0 z-0 pointer-events-none" />
      </ClientOnly>

      <!-- 🔶 Foreground layout (stays above) -->
      <div class="min-h-screen flex flex-col relative z-10">
        <!-- Navbar -->
        <Disclosure as="nav" class="relative bg-gradient-to-r from-blue-50 via-white to-purple-50 shadow-lg border-b border-blue-100" v-slot="{ open }">
          <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" v-gsap.from="{ scale: 0, delay: 1, duration: 2, ease: 'power2.out' }">
            <div class="relative flex h-20 items-center justify-between">
              <!-- Mobile menu button -->
              <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
                <DisclosureButton
                  class="relative inline-flex items-center justify-center rounded-lg p-3 text-blue-600 hover:bg-blue-100 hover:text-blue-700 focus:outline-2 focus:-outline-offset-1 focus:outline-blue-500 transition-all duration-200"
                >
                  <span class="sr-only">Open main menu</span>
                  <Bars3Icon v-if="!open" class="block w-6 h-6" aria-hidden="true" />
                  <XMarkIcon v-else class="block w-6 h-6" aria-hidden="true" />
                </DisclosureButton>
              </div>

              <!-- Logo and navigation -->
              <div class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start"
                   v-gsap.from="{ scale: 0, delay: 1,  duration: 2, ease: 'power2.out' }">
                <!-- Custom Logo -->
                <div class="flex shrink-0 items-center">
                  <NuxtLink to="/" class="flex items-center space-x-3 group">
                    <div class="relative">
                      <video 
                        src="/assets/videos/logo.mp4" 
                        autoplay 
                        loop 
                        muted 
                        playsinline 
                        class="w-12 h-12 rounded-xl shadow-lg object-cover group-hover:scale-105 transition-all duration-300 bg-red-500 border-2 border-blue-700"
                      ></video>
                      <div class="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
                        <span class="text-white font-bold text-xs">P</span>
                      </div>
                    </div>
                  </NuxtLink>
                </div>

                <!-- Desktop Navigation -->
                <div class="hidden sm:ml-8 sm:block">
                  <div class="flex space-x-2">
                    <NuxtLink
                      v-for="item in navigation"
                      :key="item.name"
                      :to="item.to"
                      class="relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 group"
                      :class="isActive(item.to) 
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105' 
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600'"
                      :aria-current="isActive(item.to) ? 'page' : undefined"
                    >
                      {{ item.name }}
                      <div v-if="isActive(item.to)" class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
                      <div v-else class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full group-hover:w-6 transition-all duration-300"></div>
                    </NuxtLink>
                  </div>
                </div>
              </div>

              <!-- Right side actions -->
              <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                <button
                  type="button"
                  class="relative rounded-full p-2.5 text-gray-600 hover:bg-blue-100 hover:text-blue-700 focus:outline-2 focus:outline-offset-2 focus:outline-blue-500 transition-all duration-200"
                >
                  <span class="sr-only">View notifications</span>
                  <BellIcon class="w-6 h-6" aria-hidden="true" />
                  <div class="absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-r from-pink-500 to-red-500 rounded-full"></div>
                </button>

                <Menu as="div" class="relative ml-3">
                  <MenuButton class="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 group">
                    <span class="sr-only">Open user menu</span>
                    <div class="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transform group-hover:scale-105 transition-all duration-300">
                      <span class="text-white font-bold text-sm">MA</span>
                    </div>
                  </MenuButton>

                  <transition
                    enter-active-class="transition ease-out duration-200"
                    enter-from-class="transform opacity-0 scale-95"
                    enter-to-class="transform opacity-100 scale-100"
                    leave-active-class="transition ease-in duration-150"
                    leave-from-class="transform opacity-100 scale-100"
                    leave-to-class="transform opacity-0 scale-95"
                  >
                    <MenuItems class="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-2xl bg-white/90 backdrop-blur-md py-2 shadow-2xl border border-white/20">
                      <div class="px-4 py-3 border-b border-gray-100">
                        <p class="text-sm font-semibold text-gray-900">Mushtaq Ahmad</p>
                        <p class="text-xs text-gray-500">mushhtaq1@gmail.com</p>
                      </div>

                      <MenuItem v-slot="{ active }">
                        <NuxtLink 
                          to="/profile" 
                          :class="[active ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700' : 'text-gray-700', 'flex items-center px-4 py-3 text-sm font-medium transition-colors duration-150']"
                        >
                          <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                          </svg>
                          Your Profile
                        </NuxtLink>
                      </MenuItem>

                      <MenuItem v-slot="{ active }">
                        <NuxtLink 
                          to="/settings" 
                          :class="[active ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700' : 'text-gray-700', 'flex items-center px-4 py-3 text-sm font-medium transition-colors duration-150']"
                        >
                          <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          </svg>
                          Settings
                        </NuxtLink>
                      </MenuItem>

                      <MenuItem v-slot="{ active }">
                        <a 
                          href="#" 
                          :class="[active ? 'bg-gradient-to-r from-red-50 to-pink-50 text-red-700' : 'text-gray-700', 'flex items-center px-4 py-3 text-sm font-medium transition-colors duration-150']"
                        >
                          <svg class="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                          </svg>
                          Sign Out
                        </a>
                      </MenuItem>
                    </MenuItems>
                  </transition>
                </Menu>
              </div>
            </div>
          </div>

          <!-- Mobile menu -->
          <DisclosurePanel class="sm:hidden bg-white/95 backdrop-blur-md border-t border-blue-100">
            <div class="space-y-1 px-4 py-4">
              <NuxtLink
                v-for="item in navigation"
                :key="item.name"
                :to="item.to"
                class="block rounded-xl px-4 py-3 text-base font-semibold transition-all duration-300"
                :class="isActive(item.to) 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600'"
                :aria-current="isActive(item.to) ? 'page' : undefined"
              >
                {{ item.name }}
              </NuxtLink>
            </div>

            <div class="border-t border-blue-100 px-4 py-4 bg-gradient-to-r from-blue-50/50 to-purple-50/50">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span class="text-white font-bold text-sm">MA</span>
                </div>
                <div>
                  <p class="text-sm font-semibold text-gray-900">Mushtaq Ahmad</p>
                  <p class="text-xs text-gray-500">Frontend Developer</p>
                </div>
              </div>
            </div>
          </DisclosurePanel>
        </Disclosure>

        <!-- Page content slot -->
        <main class="flex-1 bg-transparent">
          <slot />
        </main>
      </div>

      <!-- Footer above background as well -->
      <footer class="relative z-10 bg-gradient-to-r from-gray-900 via-gray-900 to-gray-800 text-gray-300 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-6 py-14 text-center">
          <h3 class="text-white text-xl font-bold tracking-tight">Mushtaq Ahmad</h3>
          <p class="mt-2 text-sm text-gray-400">
            Frontend / Software Engineer building fast, accessible, and delightful web apps.
          </p>

          <div class="mt-6 flex justify-center gap-6">
            <a href="https://www.linkedin.com/in/mushtaq-ahmad-7511421b8" target="_blank" rel="noopener" class="group inline-flex items-center gap-2">
              <LinkedInIcon class="w-5 h-5 text-gray-400 group-hover:text-white transition" />
              <span class="text-sm text-gray-400 group-hover:text-white transition">LinkedIn</span>
            </a>
            <a href="https://github.com/mushtaqq16" target="_blank" rel="noopener" class="group inline-flex items-center gap-2">
              <GitHubIcon class="w-5 h-5 text-gray-400 group-hover:text-white transition" />
              <span class="text-sm text-gray-400 group-hover:text-white transition">GitHub</span>
            </a>
            <a :href="`mailto:${email}`" class="group inline-flex items-center gap-2">
              <MailIcon class="w-5 h-5 text-gray-400 group-hover:text-white transition" />
              <span class="text-sm text-gray-400 group-hover:text-white transition">Email</span>
            </a>
          </div>

          <div class="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          <p class="mt-6 text-xs text-gray-400">
            © {{ year }} Mushtaq Ahmad. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/vue/24/outline'

const route = useRoute()

const navigation = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Experience', to: '/experience' },
  { name: 'Education', to: '/education' },
  { name: 'Contact', to: '/contact' },
]

const isActive = (path) => route.path === path
</script>
