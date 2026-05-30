<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui/components/DropdownMenu.vue";

const route = useRoute()
const client = useSupabaseClient()

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Cinemas', to: '/cinemas' },
  { label: 'Movies', to: '/movies' },
  { label: 'My Bookings', to: '/my-bookings' }
]

const handleLogout = async () => {
  await client.auth.signOut()
}

const profileDropdownItems: DropdownMenuItem[][] = [
  [
    {
      label: 'View Profile',
      icon: 'i-material-symbols-account-circle',
      to: '/profile',
      class: 'font-label-md text-label-md transition-colors text-on-surface hover:bg-white/5 hover:text-primary'
    } as DropdownMenuItem
  ],
  [
    {
      label: 'Logout',
      icon: 'i-material-symbols-logout',
      onSelect: () => handleLogout(),
      class: 'font-label-md text-label-md transition-colors text-on-surface hover:bg-white/5 hover:text-primary'
    } as DropdownMenuItem
  ]
]

const user = useSupabaseUser()

const isLinkActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="bg-noir-surface/80 backdrop-blur-md border-b border-[#262626] h-20 sticky top-0 z-50">
    <UContainer class="h-full flex items-center justify-between">

      <div class="flex items-center gap-10">
        <NuxtLink to="/" class="text-primary font-black tracking-wider text-2xl uppercase font-headline">
          CineReserve
        </NuxtLink>

        <nav class="hidden md:flex items-center gap-6">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.to"
            class="text-md tracking-wide relative py-2 transition-colors duration-200"
            :class="isLinkActive(link.to) ? 'text-primary font-black' : 'text-on-surface-variant font-medium hover:text-primary'"
          >
            {{ link.label }}
            <span v-if="isLinkActive(link.to)" class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          </NuxtLink>
        </nav>
      </div>

      <div class="flex items-center gap-6">
        <!-- Search Input Field -->

        <div class="hidden sm:block w-64">
          <UInput
            placeholder="Search movies..."
            type="text"
            icon="i-material-symbols-search"
            variant="none"
            size="sm"
            class="hidden md:flex items-center w-64 transition-colors duration-200"
            :ui="{
              root: 'relative w-full bg-surface-container-low border border-surface-variant rounded-xl px-4 py-2.5 flex items-center transition-colors focus-within:border-primary',
              base: 'w-full bg-transparent text-on-surface font-body-md placeholder-on-surface-variant/50 focus:outline-none',
              leadingIcon: 'text-on-surface-variant w-5 h-5 mr-2.5 pointer-events-none'
            }"
          />
        </div>

        <UDropdownMenu
          v-if="user"
          :items="profileDropdownItems"
          :popper="{ placement: 'bottom-end', offsetDistance: 8 }"
          :ui="{
            content: 'bg-surface-container/90 backdrop-blur-md ring-1 ring-white/10 divide-y divide-white/10'
          }"
        >
          <UButton
            variant="soft"
            color="neutral"
            class="bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors duration-200 rounded-xl p-3 flex items-center justify-center"
          >
            <UIcon name="i-material-symbols-person-outline" class="size-5" />
          </UButton>
        </UDropdownMenu>

        <UButton
          v-else
          variant="solid"
          size="lg"
          label="Login"
          to="/login"
        />
      </div>

    </UContainer>
  </header>
</template>
