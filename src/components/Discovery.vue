<template>
  <section class="py-xl bg-surface-container-low px-margin-mobile md:px-margin-desktop" id="discovery">
    <div class="max-w-4xl mx-auto text-center mb-lg">
      <h2 class="font-headline-lg text-headline-lg text-primary mb-sm">Qiziqishlaringizni tanlang</h2>
      <p class="font-body-md text-body-md text-on-surface-variant">Sun'iy intellekt yordamchimiz sizning didingizga eng mos keladigan mahalliy gidni topishga yordam beradi.</p>
    </div>
    <div class="max-w-3xl mx-auto glass-panel rounded-2xl p-lg shadow-sm relative overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
      
      <!-- Chips selection -->
      <div class="flex flex-wrap gap-sm justify-center mb-lg">
        <button 
          v-for="interest in interests" 
          :key="interest.id"
          class="chip px-4 py-2 rounded-full font-label-sm text-label-sm transition-colors border"
          :class="[
            selectedInterestId === interest.id 
              ? 'bg-primary-fixed-dim text-on-primary-fixed border-transparent active' 
              : 'bg-surface text-on-surface-variant border-outline-variant hover:border-primary'
          ]"
          @click="selectInterest(interest.id)"
        >
          {{ interest.label }}
        </button>
      </div>
      
      <!-- Assistant Response Box -->
      <div class="bg-surface rounded-xl p-md flex flex-col sm:flex-row items-center gap-md border border-outline-variant/50">
        <div class="w-12 h-12 bg-tertiary-container rounded-full flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-on-tertiary-container">smart_toy</span>
        </div>
        <div class="flex-grow text-center sm:text-left">
          <p class="font-body-md text-body-md text-on-surface italic">
            "{{ currentMessage }}"
          </p>
        </div>
        <button 
          @click="onMatch"
          class="bg-primary text-on-primary px-6 py-2 rounded-full font-label-md text-label-md hover:bg-primary-container transition-colors shrink-0 whitespace-nowrap mt-2 sm:mt-0"
        >
          Mosini topish
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['filter-guides'])

const interests = [
  { 
    id: 'history', 
    label: 'Tarix & Arxitektura',
    message: 'Tarixiy obidalar va arxitekturaga qiziqasizmi? Men sizga muhandislik mo\'jizalarini tushuntira oladigan va eng yaxshi suratga olish nuqtalarini biladigan gidni topaman.'
  },
  { 
    id: 'food', 
    label: 'Milliy Taomlar',
    message: 'Milliy taomlarni yaxshi ko\'rasizmi? Sizga eng mazali somsaxonalar va haqiqiy Samarqand oshini tayyorlaydigan joylarni ko\'rsatadigan gidni topib beraman!'
  },
  { 
    id: 'photo', 
    label: 'Suratkashlik',
    message: 'Ajoyib kadrlar olishni xohlaysizmi? Sizga Registon va Shoxi Zindaning eng chiroyli burchaklarini hamda yashirin panorama nuqtalarini biladigan gid hamrohlik qiladi.'
  },
  { 
    id: 'shopping', 
    label: 'Bozorlar & Xaridlar',
    message: 'Siyob bozori va hunarmandlar rastalaridan esdalik sovg\'alari xarid qilmoqchimisiz? Mahalliy narxlar bo\'yicha savdolashishga yordam beradigan gid topamiz!'
  },
  { 
    id: 'hidden', 
    label: 'Yashirin Joylar',
    message: 'Ko\'pchilik bilmaydigan, sayohatchilar kam boradigan tor ko\'chalar va yashirin choyxonalarni kashf qilishni xohlaysizmi? Mahalliy do\'stingiz buni bajara oladi.'
  }
]

const selectedInterestId = ref('history')

const currentMessage = computed(() => {
  const selected = interests.find(item => item.id === selectedInterestId.value)
  return selected ? selected.message : ''
})

const selectInterest = (id) => {
  selectedInterestId.value = id
}

const onMatch = () => {
  emit('filter-guides', selectedInterestId.value)
  // Scroll to guide list
  const el = document.getElementById('guides-list')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>
