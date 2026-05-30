<script setup lang="ts">
definePageMeta({
  layout: 'blank'
})
</script>

<template>
  <main class="h-dvh overflow-hidden flex flex-col md:flex-row bg-background selection:bg-primary-container selection:text-on-primary-container">

    <!-- Left Side: Visual Hero Graphic -->
    <LoginHero />

    <!-- Right Side: Interactive Form & Logic -->
    <LoginForm />

  </main>
</template>
