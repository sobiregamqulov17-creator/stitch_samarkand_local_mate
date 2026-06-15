<template>
  <nav class="bg-surface dark:bg-surface-container docked full-width top-0 border-b border-outline-variant/30 flat no shadows sticky z-50 flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop h-20 max-w-7xl mx-auto">
    <a class="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary tracking-tight" href="#">
      <img alt="Samarkand Local Mate Logo" class="h-[48px] w-auto" src="data:image/png;base64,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" />
    </a>
    <div class="hidden md:flex gap-md items-center">
      <a class="text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md" href="#">Home</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#concept">Guides</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#discovery">How it works</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md" href="#reviews">Contact</a>
    </div>
    <div class="hidden md:block">
      <button class="bg-secondary text-on-secondary px-6 py-3 rounded-full font-label-md text-label-md hover:bg-on-secondary-container transition-colors shadow-sm">
        Become a Guide
      </button>
    </div>
    <button class="md:hidden text-primary" @click="toggleMenu">
      <span class="material-symbols-outlined text-3xl">menu</span>
    </button>
    
    <!-- Mobile Menu dropdown -->
    <div v-if="isMobileMenuOpen" class="absolute top-20 left-0 w-full bg-surface border-b border-outline-variant/30 px-margin-mobile py-4 flex flex-col gap-sm md:hidden z-40 shadow-md">
      <a class="text-primary font-bold font-label-md text-label-md py-2 border-b border-outline-variant/10" href="#" @click="closeMenu">Home</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md py-2 border-b border-outline-variant/10" href="#concept" @click="closeMenu">Guides</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md py-2 border-b border-outline-variant/10" href="#discovery" @click="closeMenu">How it works</a>
      <a class="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md py-2" href="#reviews" @click="closeMenu">Contact</a>
      <button class="bg-secondary text-on-secondary w-full py-3 rounded-full font-label-md text-label-md hover:bg-on-secondary-container transition-colors shadow-sm mt-2">
        Become a Guide
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)

const toggleMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMenu = () => {
  isMobileMenuOpen.value = false
}
</script>
