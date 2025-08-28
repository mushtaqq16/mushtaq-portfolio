<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
    <!-- Animated background particles -->
    <div class="particles absolute inset-0 pointer-events-none">
      <div 
        v-for="n in 30" 
        :key="n" 
        class="particle absolute w-1 h-1 bg-blue-300/40 rounded-full animate-float"
        :style="getParticleStyle(n)"
      ></div>
    </div>

    <!-- Professional floating shapes -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-200/20 to-purple-200/20 rounded-full blur-xl animate-pulse"></div>
      <div class="absolute top-1/2 right-20 w-48 h-48 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-2xl animate-pulse" style="animation-delay: 2s"></div>
      <div class="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-green-200/20 to-blue-200/20 rounded-full blur-xl animate-pulse" style="animation-delay: 4s"></div>
    </div>

    <!-- Main content container -->
    <div class="relative z-10 min-h-screen flex items-center">
      <div class="container mx-auto px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          
          <!-- Left column - Text content -->
          <div class="text-center lg:text-left space-y-8">
            <!-- Greeting -->
            <div class="space-y-2">
              
                 <span class="inline-block animate-wave ml-3 text-5xl font-bold">Hi! 👋</span>
               
              <p class="text-4xl ">I'm</p>
              <h1 class="text-5xl lg:text-7xl font-black leading-tight animate-fade-in-up" style="animation-delay: 0.2s">
                <span class="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Mushtaq
                </span>
                
                <span class="text-gray-800">Ahmad</span>
                
                
              </h1>
            </div>

            <!-- Professional title -->
            <div class="space-y-4 animate-fade-in-up" style="animation-delay: 0.4s">
              <h2 class="text-2xl lg:text-3xl font-bold text-gray-700">
                Frontend Developer & Software Engineer
              </h2>
              <p class="text-lg text-gray-600 leading-relaxed max-w-2xl">
                Passionate about creating modern, responsive web applications with exceptional user experiences. 
                Specialized in <span class="font-semibold text-blue-600">Vue.js</span>, 
                <span class="font-semibold text-green-600">Nuxt.js</span>, and 
                <span class="font-semibold text-blue-500">React</span>.
              </p>
            </div>

            <!-- Education & Experience -->
            <div class="space-y-3 animate-fade-in-up" style="animation-delay: 0.6s">
              <div class="flex items-center justify-center lg:justify-start space-x-3">
                <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span class="text-gray-600 font-medium">BS Software Engineering</span>
              </div>
              <div class="flex items-center justify-center lg:justify-start space-x-3">
                <div class="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span class="text-gray-600 font-medium">Frontend Development Expert</span>
              </div>
            </div>

            <!-- Action buttons -->
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style="animation-delay: 0.8s">
              <NuxtLink 
                to="/contact"
                class="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <span class="relative z-10 flex items-center justify-center space-x-2">
                  <span>Contact Me</span>
                  <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </span>
                <div class="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </NuxtLink>
              
              <button
                @click="toggleMusic"
                class="group relative px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-700 font-semibold rounded-xl shadow-lg hover:shadow-xl border border-gray-200 hover:border-blue-300 transform hover:scale-105 transition-all duration-300"
              >
                <span class="flex items-center justify-center space-x-2">
                  <span>{{ isPlaying ? "🔇 Stop" : "🎵 Play" }} Ambience</span>
                </span>
              </button>
            </div>

            <!-- Status message -->
            <p class="text-sm text-gray-500 animate-fade-in-up" style="animation-delay: 1s">
              {{ statusMessage }}
            </p>
          </div>

          <!-- Right column - Professional image -->
          <div class="flex justify-center lg:justify-end animate-fade-in-right">
            <div class="relative group">
              <!-- Decorative background shapes -->
              <div class="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-2xl group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-500"></div>
              <div class="absolute -inset-8 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse"></div>
              
              <!-- Image container -->
              <div class="relative">
                <div class="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-white group-hover:shadow-3xl transition-all duration-500 transform group-hover:scale-105">
                  <img 
                    src="/myimg.jpg" 
                    alt="Mushtaq Ahmad - Frontend Developer"
                    class="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                
                <!-- Floating badges -->
                <div class="absolute -bottom-4 -left-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full shadow-lg animate-bounce-slow">
                  <span class="text-sm font-semibold">Vue.js Expert</span>
                </div>
                
                <div class="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-full shadow-lg animate-bounce-slow" style="animation-delay: 1s">
                  <span class="text-sm font-semibold">Nuxt.js</span>
                </div>
                
                <div class="absolute top-1/2 -left-6 bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-2 rounded-full shadow-lg animate-bounce-slow" style="animation-delay: 2s">
                  <span class="text-sm font-semibold">React</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        </div>
       </div>

    <!-- Audio element -->
    <audio ref="audioPlayer" preload="auto" loop>
      <source src="https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" type="audio/wav" />
    </audio>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, onUnmounted } from "vue";

const audioPlayer = ref(null);
const isPlaying = ref(false);
const audioContext = ref(null);
const oscillators = ref([]);
const statusMessage = ref("Ready to create amazing experiences");

// Generate random styles for particles
const getParticleStyle = (index) => {
  return {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 6}s`,
    animationDuration: `${Math.random() * 4 + 6}s`,
  };
};

// Create ambient music using Web Audio API
const createAmbientMusic = async () => {
  try {
    audioContext.value = new (window.AudioContext || window.webkitAudioContext)();
    const frequencies = [220, 330, 440, 550];
    const createdOscillators = [];
    
    frequencies.forEach((freq, index) => {
      const oscillator = audioContext.value.createOscillator();
      const gainNode = audioContext.value.createGain();
      const filter = audioContext.value.createBiquadFilter();
      
      oscillator.type = ["sine", "triangle", "sine", "triangle"][index];
      oscillator.frequency.setValueAtTime(freq, audioContext.value.currentTime);
      
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800 + index * 200, audioContext.value.currentTime);
      filter.Q.setValueAtTime(1, audioContext.value.currentTime);
      
      gainNode.gain.setValueAtTime(0, audioContext.value.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.02 + index * 0.005, audioContext.value.currentTime + 1);
      
      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.value.destination);
      
      oscillator.frequency.linearRampToValueAtTime(freq * 1.02, audioContext.value.currentTime + 8);
      oscillator.start();
      createdOscillators.push({ oscillator, gainNode, filter });
    });
    
    oscillators.value = createdOscillators;
    return true;
  } catch (error) {
    console.error("Error creating ambient music:", error);
    return false;
  }
};

const stopAmbientMusic = () => {
  oscillators.value.forEach(({ oscillator, gainNode }) => {
    try {
      gainNode.gain.linearRampToValueAtTime(0, audioContext.value.currentTime + 0.5);
      oscillator.stop(audioContext.value.currentTime + 0.5);
    } catch (error) {
      console.error("Error stopping oscillator:", error);
    }
  });
  oscillators.value = [];
  
  if (audioContext.value) {
    audioContext.value.close();
    audioContext.value = null;
  }
};

const toggleMusic = async () => {
  if (!isPlaying.value) {
    statusMessage.value = "Creating ambient atmosphere...";
    const success = await createAmbientMusic();
    if (success) {
      isPlaying.value = true;
      statusMessage.value = "Ambient music playing softly ♪";
    } else {
      statusMessage.value = "Audio unavailable - browser restrictions";
    }
  } else {
    stopAmbientMusic();
    isPlaying.value = false;
    statusMessage.value = "Ready to create amazing experiences";
  }
};

onUnmounted(() => {
  if (isPlaying.value) {
    stopAmbientMusic();
  }
});
</script>

<style scoped>
/* Professional animations */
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

@keyframes fade-in-right {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes wave {
  0%, 100% { transform: rotate(0deg); }
  10%, 30% { transform: rotate(14deg); }
  20% { transform: rotate(-8deg); }
  40% { transform: rotate(-4deg); }
  50% { transform: rotate(10deg); }
  60% { transform: rotate(0deg); }
}

@keyframes float {
  0%, 100% { 
    transform: translateY(0px) translateX(0px); 
    opacity: 0.3; 
  }
  50% { 
    transform: translateY(-20px) translateX(10px); 
    opacity: 0.7; 
  }
}

@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.animate-fade-in-up {
  animation: fade-in-up 0.8s ease-out forwards;
  opacity: 0;
}

.animate-fade-in-right {
  animation: fade-in-right 1s ease-out forwards;
  opacity: 0;
}

.animate-wave {
  animation: wave 2s ease-in-out infinite;
  transform-origin: 70% 70%;
}

.animate-float {
  animation: float 8s ease-in-out infinite;
}

.animate-bounce-slow {
  animation: bounce-slow 3s ease-in-out infinite;
}

/* Custom shadow */
.shadow-3xl {
  box-shadow: 0 25px 60px -12px rgba(0, 0, 0, 0.25);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
</style>