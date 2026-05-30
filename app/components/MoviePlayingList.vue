<script setup lang="ts">
import type { Movie } from './MovieCard.vue'

interface Props {
  title?: string
  subtitle?: string
  viewAllLink?: string
  movies?: Movie[]
}

withDefaults(defineProps<Props>(), {
  title: 'Now Playing',
  subtitle: 'The hottest titles currently in theaters.',
  viewAllLink: '/movies',
  movies: () => [
    {
      id: 1,
      title: 'Stellar Echoes',
      rating: 8.8,
      genres: 'Sci-Fi • Thriller',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtD2M_xy-ZqJy7x1OU7k9JFf42O2uRLyUdvWCltVmwLXbPMvgnt3R7MYihxrym_Bfr5mndnoF3MYY9xJ8htZ_BNv22hNlEZN0yIPxcWb3bqXppks92L9bhhnetfllWdpJWHg1fOwfpDSIslWqvrkbgUztbDdgd_XTAOeAN0yW5p_ZC41mvbrhraUWHLBJxT-HlxqbrT8VXOxx5GXzxh_7svg83lnX0ohcHw38bBpoox8UvHEJuZA9wIZXeU4sVhP_m204OYoTHAPNH'
    },
    {
      id: 2,
      title: 'Neon Rain',
      rating: 7.5,
      genres: 'Action • Crime',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGeYtgI6FgW4DMKU4KAjVVgI9tFAmW1Avkz0SzQdIVZhJZ_N2xBXTitt_vB2di9x3SIQ4bf_jDQ2-F8wXlJDniH-BZ_D89kBzyWLJZpxYU0qmJrAFN27No2kUZfflFy_9HDBtSC5ZrgLyeUDojT5wqUDsIH34sAQW87RN5YVoJdyouLBSBjY8q6tPRf-GmUBh9BiaASpJNTUvLZG4B_17-weG9GxiIXzl104noPnoUnu-b-5c4ykwka3EbHCdwPbWPUWAd0m_CmQlf'
    }
  ]
})
</script>

<template>
  <section class="px-margin-mobile md:px-margin-desktop py-stack-lg space-y-stack-md">

    <!-- Section Header -->
    <div class="flex justify-between items-end mb-gutter">
      <div>
        <h2 class="font-headline-md text-on-surface">{{ title }}</h2>
        <p class="font-body-md text-on-surface-variant">{{ subtitle }}</p>
      </div>

      <NuxtLink
        :to="viewAllLink"
        class="text-primary hover:text-inverse-primary font-label-md flex items-center gap-1 transition-colors"
      >
        View All
        <UIcon name="i-material-symbols-arrow-forward" class="w-4.5 h-4.5" />
      </NuxtLink>
    </div>

    <!-- Movie Cards Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-gutter">
      <!-- Look how clean this is now! 👇 -->
      <MovieCard
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
      />
    </div>

  </section>
</template>
