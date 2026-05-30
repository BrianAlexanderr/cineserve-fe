<!-- components/AppFooter.vue -->
<script setup lang="ts">
const footerLinks = [
  { label: 'Support', to: '/support' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Newsletter', to: '/newsletter' }
]
</script>

<template>
  <footer class="bg-noir-surface border-t border-[#262626] py-10 mt-auto">
    <UContainer class="px-4 sm:px-6">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">

        <div class="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 w-full md:w-auto">

          <NuxtLink to="/" class="text-primary font-black tracking-wider text-xl uppercase font-headline">
            CineReserve
          </NuxtLink>

          <ul class="flex flex-wrap items-center justify-center gap-6">
            <li v-for="item in footerLinks" :key="item.label">
              <NuxtLink
                :to="item.to"
                class="text-xs text-primary hover:text-white tracking-wide transition-colors duration-150"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="text-xs text-noir-outline tracking-wide text-center md:text-right">
          &copy; {{ new Date().getFullYear() }} CineReserve. The Midnight Premiere Experience.
        </div>

      </div>
    </UContainer>
  </footer>
</template>
