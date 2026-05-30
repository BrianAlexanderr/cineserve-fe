<!-- layouts/default.vue -->
<template>
  <!-- Full view height wrapper enforcing the CineReserve dark interface background -->
  <div class="min-h-screen flex flex-col bg-noir-surface text-noir-on-surface">

    <!-- Top Global Nav -->
    <AppHeader />

    <!-- Core Viewport Window -->
    <main class="grow">
      <slot />
    </main>

    <!-- Bottom Global Nav Info -->
    <AppFooter />

  </div>
</template>
