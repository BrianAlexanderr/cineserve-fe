<script setup lang="ts">
// Define props so this component can be reused for other movies dynamically
interface Props {
  title?: string
  description?: string
  backgroundImage?: string
  tags?: string[]
  rating?: number
}

// Set the default values to your "Neon Horizon" data
withDefaults(defineProps<Props>(), {
  title: 'NEON HORIZON',
  description: 'In a world where memories are currency, a rogue archivist must steal the ultimate truth before the city resets. Experience the visual spectacle of the decade in stunning IMAX.',
  backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGH9l9u7dELunExrcRlSmqxgnyMXwRuMTejSzKMFhT0Uw2nqiHW7xrizVDQkV1kXgrW0ZzKm8T9Pm6OtrJ4hbNYYILcGPsTUEmVtMwG9iBB73PS7fBTvLwEbpd3UfnJcG-DDqxb3ZRdIBjvWRnA9ugRXdHbH-p4WMxWlkhhJBXDZnSXSm5a4gOBJF9a83st4_hEriBs8Z0fJPtro2AFZTtaDs6c9BbN-4KTKQubTUo0RfJfOt_mZpH3loY4jOP11yi9Rkoeh_4JNuj',
  tags: () => ['Sci-Fi', 'Action'],
  rating: 9.2
})
</script>

<template>
  <section class="relative w-full h-[calc(100dvh-5rem)] min-h-150 flex items-end pb-margin-desktop px-margin-mobile md:px-margin-desktop group overflow-hidden">

    <!-- Background Image & Gradients -->
    <div class="absolute inset-0 z-0 bg-surface-container-lowest">
      <img
        :src="backgroundImage"
        :alt="`${title} Hero background`"
        class="w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
      />
      <!-- Vignette and Fade Gradients to blend into your dark Noir theme -->
      <div class="absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent"></div>
      <div class="absolute inset-0 bg-linear-to-r from-background via-transparent to-transparent"></div>
    </div>

    <!-- Content Overlay -->
    <div class="relative z-10 w-full max-w-4xl space-y-stack-md">

      <!-- Tags & Rating Area -->
      <div class="flex gap-2 mb-4">
        <!-- Genre Tags -->
        <span
          v-for="tag in tags"
          :key="tag"
          class="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 px-3 py-1 rounded-full font-label-sm text-on-surface"
        >
          {{ tag }}
        </span>

        <!-- Rating Tag -->
        <span class="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 px-3 py-1 rounded-full font-label-sm text-secondary flex items-center gap-1">
          <UIcon name="i-material-symbols-star" class="w-3.5 h-3.5" />
          {{ rating }}
        </span>
      </div>

      <!-- Typography Setup -->
      <h1 class="font-display-lg-mobile md:font-display-lg text-on-surface leading-tight drop-shadow-lg uppercase">
        {{ title }}
      </h1>
      <p class="font-body-lg text-on-surface-variant max-w-2xl drop-shadow-md">
        {{ description }}
      </p>

      <!-- Action Buttons -->
      <div class="flex flex-wrap gap-4 pt-4">
        <!-- Book Tickets Button (Primary Red Accent) -->
        <UButton
          icon="i-material-symbols-confirmation-number"
          label="Book Tickets"
          variant="solid"
          class="bg-primary-container text-on-primary-container hover:bg-inverse-primary transition-colors px-8 py-4 font-label-md flex items-center gap-2 shadow-[0_0_15px_rgba(229,9,20,0.5)]"
        />

        <!-- Watch Trailer Button (Glass/Ghost effect) -->
        <UButton
          icon="i-material-symbols-play-arrow"
          label="Watch Trailer"
          variant="solid"
          class="bg-surface-container-low/40 backdrop-blur-md border border-outline-variant/50 text-on-surface hover:bg-surface-container-high transition-colors px-8 py-4 font-label-md flex items-center gap-2"
        />
      </div>

    </div>
  </section>
</template>
