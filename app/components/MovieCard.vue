<script setup lang="ts">
export interface Movie {
  id: string | number
  title: string
  image: string
  rating: number
  genres: string
}

defineProps<{
  movie: Movie
}>()
</script>

<template>
  <div class="group cursor-pointer relative rounded-lg overflow-hidden">

    <div class="aspect-2/3 relative rounded-lg overflow-hidden bg-surface-container-low/60 border border-outline-variant/30">
      <img
        :src="movie.image"
        :alt="`${movie.title} Poster`"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      <div class="absolute top-2 right-2 bg-secondary-container text-on-secondary-container font-label-sm px-2 py-1 rounded-sm shadow-md flex items-center gap-1 z-10">
        <UIcon name="i-material-symbols-star" class="w-3.5 h-3.5" />
        {{ movie.rating }}
      </div>

      <div class="absolute inset-0 bg-background/80 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 backdrop-blur-sm">
        <UButton
          label="Quick Book"
          variant="solid"
          class="bg-primary-container text-on-primary-container px-4 py-2 hover:bg-inverse-primary transition-colors font-label-sm"
        />
      </div>
    </div>

    <div class="mt-stack-sm">
      <h3 class="font-headline-sm text-[18px] leading-tight text-on-surface truncate">
        {{ movie.title }}
      </h3>
      <p class="font-label-sm text-on-surface-variant mt-1">
        {{ movie.genres }}
      </p>
    </div>

  </div>
</template>
