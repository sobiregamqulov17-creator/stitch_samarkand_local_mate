<template>
  <section class="py-xl px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto" id="guides-list">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-lg gap-sm">
      <div>
        <h2 class="font-headline-lg text-headline-lg text-primary mb-xs">Mahalliy do'stlarimiz</h2>
        <p class="font-body-md text-body-md text-on-surface-variant">Sizga hamroh bo'lishga tayyor bo'lgan ba'zi gidlarimiz bilan tanishing.</p>
      </div>
      
      <!-- Filter indicator -->
      <div v-if="activeFilter" class="flex items-center gap-xs bg-primary/10 text-primary px-3 py-1 rounded-full text-label-sm font-label-sm">
        <span>Kategoriya: {{ activeFilterLabel }}</span>
        <button @click="resetFilter" class="hover:text-secondary shrink-0 flex items-center">
          <span class="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
      
      <button 
        v-if="!activeFilter"
        class="hidden md:flex items-center gap-xs text-primary font-label-md text-label-md hover:underline"
        @click="showAll"
      >
        Barchasini ko'rish <span class="material-symbols-outlined">arrow_forward</span>
      </button>
    </div>
    
    <!-- No matches fallback -->
    <div v-if="filteredGuides.length === 0" class="text-center py-xl bg-surface-container rounded-xl border border-outline-variant/30">
      <span class="material-symbols-outlined text-5xl text-outline mb-sm">person_search</span>
      <p class="font-headline-md text-headline-md text-on-surface mb-xs">Gidlar topilmadi</p>
      <p class="font-body-md text-body-md text-on-surface-variant mb-md">Ushbu kategoriya bo'yicha hozircha bo'sh gidlar yo'q.</p>
      <button @click="resetFilter" class="bg-primary text-on-primary px-6 py-2 rounded-full font-label-md text-label-md hover:bg-primary-container transition-colors">
        Barcha gidlarni ko'rish
      </button>
    </div>
    
    <!-- Cards grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-md">
      <GuideCard 
        v-for="guide in filteredGuides" 
        :key="guide.id" 
        :guide="guide" 
      />
    </div>
    
    <button 
      v-if="activeFilter"
      @click="resetFilter"
      class="mt-md flex justify-center items-center gap-xs text-primary font-label-md text-label-md hover:underline w-full py-3 border border-outline-variant rounded-full"
    >
      Barcha gidlarni ko'rsatish
    </button>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import GuideCard from './GuideCard.vue'

const props = defineProps({
  filterCategory: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['reset-filter'])

const guides = ref([
  {
    id: 1,
    name: 'Azamat R.',
    subtitle: 'Tarixchi & Kofe shinavandasi',
    rating: 4.9,
    tags: ['Tarix', 'Kafe'],
    description: 'Men sizga kitoblarda yozilmagan shahar sirlarini aytib beraman va eng yaxshi qahvaxonani ko\'rsataman.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxmk1mVT6QNkvinRh-ILMKIxOMXXyOjPKwnPifmexmBdv7Q22tINr2V47S3fpN4faWYhIwSaC6iWlQMPKBkKVHMoYrWpaPRU496QTxRpaUOSWxuTbr34oMzTgSO3q9UxqcUr0n2zB5-9ud6SWcaJWSzj925HfauxQY0duKwIZRk72UZdxJNAWCIw9kAZaecxP2QEucsmb5OGFFp1sLdQz5NNNBcdx8zHoA7czh3MwfSlygGKkwyiIJExZq188vesWOrf-c8TuAQPaa',
    categories: ['history', 'hidden']
  },
  {
    id: 2,
    name: 'Nilufar S.',
    subtitle: 'Pazandalik ixlosmandi',
    rating: 5.0,
    tags: ['Taomlar', 'Bozor'],
    description: 'Siyob bozorining eng mazaali nonlarini va haqiqiy Samarqand oshini qayerdan topishni bilaman.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWH3i19bNQ7HH9lpxqMWOW8W6P7nv_EZQVREHrdWuQGuUtf7oUF82Fx3bdGjFWAiiPbDX4mNi-cBIsw1DJTfJIcnC9G7ZUJewa8T6ARCFe1y6FtxsVfCw5ktbg9zKlHujUr0iEhQBI2SKlAjoy8NDR4-0-dr0hJQFjovyNJbp_2UwIJQ17SmuWAm29f9SWM9SdGNKldhG4lRy1Lyx_z8NjYm6bDbgt7cUPr_mcUfW_TMeUC4G2JY7GV-ymScI8gv574wKgJsq57tj_',
    categories: ['food', 'shopping']
  },
  {
    id: 3,
    name: 'Timur M.',
    subtitle: 'Suratkash',
    rating: 4.8,
    tags: ['Foto', 'Kechki shahar'],
    description: 'Eng chiroyli suratlarni olish uchun Registonning eng zo\'r burchaklarini sizga ko\'rsataman.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOJloORwTSIWO9eKE3CiURqtoZg7KSK7PELTolmEYy9ZGZ-242QCbik3hqhjlzCmEhKmYOs7eg9IQexrXdT6UQj8dUTR6rALBAXXszxRma4TfMN_QgpNEPepdroIpR4WRU4VbTEmOGcVTlzYFHluYjRTGCCiC-SlERV78dYMbh3X4vvL1wU_DDCrrMeQnKYTXWw8Xr8pQnvSPHkY_Dy4POBkwIHWYKIsnRVxZ_oW8pliNjNrW0FCZFna8LnEEmjsIEQhd_-vCFPqB9',
    categories: ['photo', 'hidden']
  }
])

const activeFilter = computed(() => props.filterCategory)

const activeFilterLabel = computed(() => {
  switch (props.filterCategory) {
    case 'history': return 'Tarix & Arxitektura'
    case 'food': return 'Milliy Taomlar'
    case 'photo': return 'Suratkashlik'
    case 'shopping': return 'Bozorlar & Xaridlar'
    case 'hidden': return 'Yashirin Joylar'
    default: return ''
  }
})

const filteredGuides = computed(() => {
  if (!props.filterCategory) return guides.value
  return guides.value.filter(guide => guide.categories.includes(props.filterCategory))
})

const resetFilter = () => {
  emit('reset-filter')
}

const showAll = () => {
  resetFilter()
}
</script>
