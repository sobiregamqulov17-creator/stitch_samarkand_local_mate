<template>
  <div class="bg-surface rounded-xl overflow-hidden border border-surface-variant shadow-sm hover:shadow-md transition-shadow group cursor-pointer relative">
    <div class="absolute top-sm right-sm bg-surface-container-highest px-2 py-1 rounded text-primary font-label-sm text-label-sm flex items-center gap-1 z-10">
      <span class="material-symbols-outlined filled text-[14px] text-tertiary">star</span> 
      {{ guide.rating.toFixed(1) }}
    </div>
    <div class="h-64 overflow-hidden relative">
      <img 
        :alt="guide.name" 
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        :src="guide.image"
      />
    </div>
    <div class="p-md">
      <h3 class="font-headline-md text-headline-md text-on-surface mb-1">{{ guide.name }}</h3>
      <p class="font-body-md text-body-md text-outline mb-sm">{{ guide.subtitle }}</p>
      <div class="flex flex-wrap gap-xs mb-md">
        <span 
          v-for="tag in guide.tags" 
          :key="tag" 
          class="bg-surface-container-high px-2 py-1 rounded font-label-sm text-label-sm text-on-surface-variant"
        >
          {{ tag }}
        </span>
      </div>
      <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">
        {{ guide.description }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  guide: {
    type: Object,
    required: true
  }
})
</script>
