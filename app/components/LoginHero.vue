<script setup lang="ts">
const heroImg = ref<HTMLElement | null>(null)

// Handle the parallax effect natively in Vue
const handleMouseMove = (e: MouseEvent) => {
  if (!heroImg.value) return
  const moveX = (e.clientX - window.innerWidth / 2) * 0.005
  const moveY = (e.clientY - window.innerHeight / 2) * 0.005
  heroImg.value.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`
}

onMounted(() => {
  if (window.innerWidth > 768) {
    window.addEventListener('mousemove', handleMouseMove)
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>

<template>
  <section class="hidden md:flex md:w-3/5 lg:w-2/3 relative overflow-hidden bg-surface-dim">
    <div class="absolute inset-0 z-10 bg-linear-to-t from-background via-background/40 to-transparent"></div>

    <img
      ref="heroImg"
      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBefbI1I5D7rbVR5cZ8NaW2w5ukHMrWrPi5rAQjeBcMxd4fcbCxJrAmvM3yvRp3bFZjpeH8Urwwkx2nvW19ye_6hbb4JNz4j1Nug8RUCazqPkjmFccDEgQTOexQDlAj3NrJsQphTePrLOw4ZDSQcfoAxc_0z85nrAXi6lyfiLPZOamWyV1YpJ_tzxEzxKmfTS7uSVDxEeL33xwaRF4XDGis84rURWm2kEB1t7d0AvmXgGnHBN2r8t3gAe1qKp7TjVuM9KIihdOmUZOv"
      alt="Cinematic background"
      class="absolute inset-0 w-full h-full object-cover grayscale opacity-40 mix-blend-luminosity scale-110 animate-[pulse_10s_infinite] transition-transform duration-75 ease-out"
    />

    <div class="relative z-20 flex flex-col justify-end p-margin-desktop space-y-stack-md max-w-2xl">
      <span class="text-primary-container font-label-sm uppercase tracking-widest">
        Premiere Access
      </span>
      <h2 class="font-display-lg text-on-surface leading-tight">
        Step into the <br/>
        <span class="text-primary-container">Extraordinary.</span>
      </h2>
      <p class="font-body-lg text-on-surface-variant max-w-lg">
        Experience cinema the way it was meant to be seen. From the front row to the VIP lounge, CineReserve makes every screening an event.
      </p>
    </div>
  </section>
</template>
