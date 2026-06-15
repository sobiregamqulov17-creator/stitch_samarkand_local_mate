<template>
  <div class="min-h-screen bg-background text-on-background">
    <Navbar />
    <main>
      <Hero />
      <Concept />
      <Discovery @filter-guides="handleFilterGuides" />
      <GuidesList 
        :filter-category="selectedCategory" 
        @reset-filter="handleResetFilter" 
      />
      <Reviews />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useHead } from '@unhead/vue'
import Navbar from '../components/Navbar.vue'
import Hero from '../components/Hero.vue'
import Concept from '../components/Concept.vue'
import Discovery from '../components/Discovery.vue'
import GuidesList from '../components/GuidesList.vue'
import Reviews from '../components/Reviews.vue'
import Footer from '../components/Footer.vue'

// Set SEO Metadata
useHead({
  title: 'Samarkand Local Mate | Sizning mahalliy gidingiz',
  meta: [
    {
      name: 'description',
      content: 'Samarqand shahri bo\'ylab haqiqiy mahalliy do\'stingiz (gidingiz) bilan sayohat qiling. Sizning qiziqishlaringizga mos keluvchi tekshirilgan yosh gidlar.'
    },
    {
      property: 'og:title',
      content: 'Samarkand Local Mate | Sizning mahalliy gidingiz'
    },
    {
      property: 'og:description',
      content: 'Samarqand bo\'ylab haqiqiy mahalliy do\'st bilan shaharning yashirin sirlarini kashf eting. Qiziqishlaringizga mos yo\'lboshchilar.'
    },
    {
      property: 'og:image',
      content: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD217xp3zGZA3qvVNppa6JBz8_hyYdhAlZyxB0D82Z0NBycFvYBCrvPZiLW5SLE2FNMz3Aau1UmQZwU_DdcSYaraS5Fvmiw8HRCx1zmWin0Cf7xBxRsgSm92CI9gx0oT7ZPejNuE3MjZCzlkMlkH7VC2Xuhym0S9JUN6YPYF5sLaHvx6z8zhuSpYaMYble-YxKs03X1G-H48kr4kbs-GQxtBYLM14j45cYajjH6zxQPYgaIevZyuVRmzL5ws0x7DhxcuLpNIfSIK75N'
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image'
    }
  ]
})

const selectedCategory = ref('')

const handleFilterGuides = (category) => {
  selectedCategory.value = category
}

const handleResetFilter = () => {
  selectedCategory.value = ''
}
</script>
