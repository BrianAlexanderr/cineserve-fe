<script setup lang="ts">
import type {Form} from "#ui/types";
import type {RegisterSchema} from "~/utils/validation";

definePageMeta({
  layout: 'blank'
})

const socialLogins = [
  { name: 'Google', icon: 'i-simple-icons-google' },
  { name: 'X', icon: 'i-simple-icons-x' },
  { name: 'Apple', icon: 'i-simple-icons-apple' },
  { name: 'Facebook', icon: 'i-simple-icons-facebook' }
]
</script>

<template>
  <div class="text-on-surface font-body-md overflow-hidden cinema-gradient min-h-screen flex flex-col">

    <div class="fixed inset-0 z-0">
      <img alt="Cinematic Background" class="w-full h-full object-cover opacity-20 grayscale brightness-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcqVuEqtWeINRhGpuvB3aB_LhRWy4ZYlOwu67vB4-HfO6jhQ8uoj1WsAx2EMbN_2ri-RquDvHKpPakUTRts_tdcXea8jSULrGgp8RyGrG2rHz541gbzrwJUmmDCWEW1mCh_nZbh5L6lqedR26lUgTEIxMt_3sr2lsIWkA7IDKfiPtYuhsbr5ofqtAChWZIeDInPCmo0c1VcezoZ5norF0RSq-Dec7V_Hf6KA7qPpfHjAK4_YuqiUU0udNUvZPJb57crkgxBMsrWKdu">
      <div class="absolute inset-0 bg-linear-to-t from-background via-background/80 to-transparent"></div>
    </div>

    <main class="relative z-10 grow flex items-center justify-center px-4 py-2">
      <div class="w-full max-w-lg">

        <div class="text-center mb-3 sm:mb-4">
          <h1 class="font-display-lg-mobile text-2xl sm:text-3xl text-primary-container tracking-tighter uppercase mb-0.5">
            CineReserve
          </h1>
          <h2 class="font-headline-sm text-base sm:text-lg text-on-surface">
            Create Your Account
          </h2>
          <p class="hidden md:block font-body-md text-xs text-on-surface-variant mt-1">
            Join the premiere circle for exclusive access.
          </p>
        </div>

        <div class="bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl p-4 sm:p-5 rounded-2xl">

          <RegisterForm />

          <div class="relative my-3 sm:my-4 flex items-center">
            <div class="grow border-t border-white/10"></div>
            <span class="mx-3 text-[9px] text-gray-400 uppercase tracking-widest">Or sign up with</span>
            <div class="grow border-t border-white/10"></div>
          </div>

          <div class="grid grid-cols-2 gap-2 sm:gap-3">
            <button v-for="social in socialLogins" :key="social.name" class="flex items-center justify-center space-x-2 py-1.5 border border-white/10 rounded-lg hover:bg-white/5 transition-colors group">
              <UIcon :name="social.icon" class="w-3.5 h-3.5 text-gray-300 group-hover:text-white transition-colors" />
              <span class="text-[11px] font-semibold uppercase tracking-wider text-gray-300 group-hover:text-white">{{ social.name }}</span>
            </button>
          </div>
        </div>

        <div class="text-center mt-3 sm:mt-4">
          <p class="text-[13px] text-gray-400">
            Already have an account?
            <NuxtLink to="/login" class="text-red-500 font-bold hover:text-red-400 transition-colors inline-flex items-center">
              Sign in <UIcon name="i-material-symbols-login" class="ml-1 text-[14px]" />
            </NuxtLink>
          </p>
        </div>
      </div>
    </main>

    <footer class="relative z-10 py-2 sm:py-3 border-t border-white/5 bg-background/40 backdrop-blur-sm">
      <div class="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-[10px]">
        <p class="text-gray-500 mb-1 md:mb-0">
          © 2026 CineReserve. All rights reserved.
        </p>
        <div class="flex space-x-4">
          <NuxtLink to="/help" class="text-gray-500 hover:text-white transition-colors">Help Center</NuxtLink>
          <NuxtLink to="/contact" class="text-gray-500 hover:text-white transition-colors">Contact</NuxtLink>
        </div>
      </div>
    </footer>
  </div>
</template>
