<!-- Cinematic aurora background (behind navbar) -->
<template>
    <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
  <svg class="absolute -top-24 left-1/2 -translate-x-1/2 w-[140vw] h-[60vh]" viewBox="0 0 1600 600" fill="none">
    <defs>
      <!-- Wide gradient used by ribbons -->
      <linearGradient id="auroraGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#60A5FA"/>
        <stop offset="0.5" stop-color="#A78BFA"/>
        <stop offset="1" stop-color="#F472B6"/>
      </linearGradient>
      <!-- Soft blur -->
      <filter id="blur20" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="20" />
      </filter>
    </defs>

    <!-- Ribbon 1 -->
    <path
      d="M-100,250 C250,180 550,320 900,250 C1150,200 1350,300 1750,240 L1750,600 L-100,600 Z"
      fill="url(#auroraGrad)"
      opacity="0.35"
      filter="url(#blur20)"
      v-gsap.to="{ x: 60, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' }"
    />
    <!-- Ribbon 2 -->
    <path
      d="M-100,140 C250,90 650,220 1000,140 C1250,90 1450,160 1750,120 L1750,600 L-100,600 Z"
      fill="url(#auroraGrad)"
      opacity="0.28"
      filter="url(#blur20)"
      v-gsap.to="{ x: -80, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.5 }"
    />
  </svg>
</div>
<!-- Subtle animated grain overlay -->
<div class="pointer-events-none fixed inset-0 -z-10 opacity-[0.06] mix-blend-soft-light">
  <svg class="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="none">
    <filter id="noiseFilter">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.9"
        numOctaves="2"
        seed="8"
        stitchTiles="stitch"
        v-gsap.to="{ attr: { baseFrequency: 1.2 }, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' }"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noiseFilter)"></rect>
  </svg>
</div>
<div class="relative">
  <!-- your video -->
  <video
    src="/assets/videos/logo.mp4"
    autoplay loop muted playsinline
    class="w-12 h-12 rounded-xl shadow-lg object-cover group-hover:scale-105 transition-all duration-300 border-2 border-blue-700 bg-red-500"
  ></video>

  <!-- rotating ring -->
  <svg
    class="absolute -inset-2"
    viewBox="0 0 64 64"
    v-gsap.to="{ rotate: 360, transformOrigin: '32px 32px', duration: 10, repeat: -1, ease: 'none' }"
  >
    <defs>
      <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#60A5FA"/>
        <stop offset="1" stop-color="#A78BFA"/>
      </linearGradient>
      <filter id="ringGlow">
        <feGaussianBlur stdDeviation="1.5" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="32" cy="32" r="28" fill="none" stroke="url(#ringGrad)" stroke-width="2" filter="url(#ringGlow)" opacity="0.9"/>
    <circle cx="32" cy="32" r="28" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-dasharray="6 10"/>
  </svg>

  <!-- little badge you already had -->
  <div class="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
    <span class="text-white font-bold text-xs">P</span>
  </div>
</div>
<!-- Footer wave (place at top inside <footer>) -->
<div class="relative -mt-1">
  <svg class="w-full h-10"
       viewBox="0 0 1440 90"
       preserveAspectRatio="none"
       v-gsap.whenVisible.from="{ opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' }">
    <path d="M0,40 C200,90 400,0 720,50 C1040,100 1240,20 1440,60 L1440,90 L0,90 Z"
          fill="rgba(255,255,255,0.06)"/>
  </svg>
</div>


</template>

<script setup>

</script>

<style lang="scss" scoped>

</style>
