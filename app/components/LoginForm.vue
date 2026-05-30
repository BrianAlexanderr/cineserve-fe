<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter, navigateTo } from '#app'
import type { Form } from "#ui/types"

const client = useSupabaseClient()
const route = useRoute()
const router = useRouter()

const form = ref<Form<LoginSchema>>()

const showPassword = ref(false)
const isLoading = ref(false)
const errorMessage = ref('')

const formState = reactive({
  email: '',
  password: ''
})

onBeforeMount(async () => {
  // Gunakan route.hash dan route.query dari Nuxt
  const error = route.query.error || route.hash.includes('error')
  const errorDesc = route.query.error_description || new URLSearchParams(route.hash.substring(1)).get('error_description')

  if (error) {
    errorMessage.value = errorDesc?.toString().replace(/\+/g, ' ') || 'Login attempt was canceled.'
    router.replace({ query: {}, hash: '' })
    return
  }

  const { data: { session } } = await client.auth.getSession()
  if (session) {
    return navigateTo('/')
  }
})

const handleLogin = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const { error } = await client.auth.signInWithPassword({
      email: formState.email,
      password: formState.password
    })

    if (error) throw error
    navigateTo('/')
  } catch (err: any) {
    errorMessage.value = err.message || 'Invalid email or password.'
  } finally {
    isLoading.value = false
  }
}

const socialLogins = [
  { name: 'Google', provider: 'google', icon: 'i-simple-icons-google' },
  { name: 'X', provider: 'twitter', icon: 'i-simple-icons-x' },
  { name: 'Apple', provider: 'apple', icon: 'i-simple-icons-apple' },
  { name: 'Facebook', provider: 'facebook', icon: 'i-simple-icons-facebook' }
] as const

const handleSocialLogin = async (provider: 'google' | 'twitter' | 'apple' | 'facebook') => {
  errorMessage.value = ''

  try {
    const { error } = await client.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/login`
      }
    })
    if (error) throw error
  } catch (err: any) {
    errorMessage.value = err.message || `Failed to initialize ${provider} login.`
  }
}
</script>

<template>
  <section class="flex-1 flex flex-col items-center justify-center p-margin-mobile md:p-margin-desktop bg-background z-30 relative overflow-hidden">

    <!-- Background Accents -->
    <div class="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-primary-container/5 blur-[120px] rounded-full pointer-events-none"></div>
    <div class="absolute bottom-[-10%] left-[-10%] w-[30vw] h-[30vw] bg-primary-container/10 blur-[100px] rounded-full pointer-events-none"></div>

    <div class="w-full max-w-md space-y-stack-lg relative z-10">

      <div class="flex flex-col items-center md:items-start space-y-2">
        <h1 class="font-display-lg-mobile text-primary-container tracking-tighter">CineReserve</h1>
        <p class="font-headline-sm text-on-surface">Welcome Back</p>
      </div>

      <!-- Global Form Error Alert -->
      <UAlert
        v-if="errorMessage"
        icon="i-material-symbols-error-outline"
        color="error"
        variant="subtle"
        :title="errorMessage"
        class="mb-4"
      />

      <!-- Email / Password Form -->
      <UForm ref="form" @submit="handleLogin" :schema="loginSchema" :state="formState" class="space-y-stack-lg">
        <div class="space-y-stack-md">

          <UFormField name="email">
            <template #label>
              <span class="font-label-sm text-on-surface-variant uppercase">Email Address</span>
            </template>

            <UInput
              id="email"
              v-model="formState.email"
              type="email"
              :disabled="isLoading"
              @focus="form?.clear('email')"
              placeholder="name@example.com"
              icon="i-material-symbols-mail-outline"
              variant="none"
              :ui="{
                root: 'w-full relative group border-b border-surface-container-highest focus-within:border-primary-container transition-colors',
                base: 'w-full py-4 pl-10 pr-0 bg-transparent text-on-surface font-body-md placeholder:text-surface-container-highest focus:outline-none',
                leadingIcon: 'text-surface-container-highest group-focus-within:text-primary-container transition-colors w-5 h-5'
              }"
            />
          </UFormField>

          <UFormField name="password">
            <template #label>
              <span class="font-label-sm text-on-surface-variant uppercase">Password</span>
            </template>

            <template #hint>
              <NuxtLink to="/forgot-password" class="font-label-sm text-primary-container hover:underline transition-all">
                Forgot password?
              </NuxtLink>
            </template>

            <UInput
              id="password"
              v-model="formState.password"
              :type="showPassword ? 'text' : 'password'"
              :disabled="isLoading"
              @focus="form?.clear('password')"
              placeholder="••••••••"
              icon="i-material-symbols-lock-outline"
              variant="none"
              :ui="{
                root: 'w-full relative group border-b border-surface-container-highest focus-within:border-primary-container transition-colors',
                base: 'w-full py-4 pl-10 pr-12 bg-transparent text-on-surface font-body-md placeholder:text-surface-container-highest focus:outline-none',
                leadingIcon: 'text-surface-container-highest group-focus-within:text-primary-container transition-colors w-5 h-5',
                trailing: 'flex items-center'
              }"
            >
              <template #trailing>
                <UButton
                  variant="ghost"
                  :icon="showPassword ? 'i-material-symbols-visibility-off-outline' : 'i-material-symbols-visibility-outline'"
                  :aria-label="showPassword ? 'Hide password' : 'Show password'"
                  class="text-surface-container-highest hover:text-primary-container transition-colors p-1 pointer-events-auto"
                  @click.prevent="showPassword = !showPassword"
                />
              </template>
            </UInput>
          </UFormField>
        </div>

        <UButton
          type="submit"
          label="Sign In"
          :loading="isLoading"
          :disabled="isLoading"
          variant="solid"
          class="w-full bg-primary-container text-on-primary-container py-5 font-headline-sm flex justify-center hover:bg-inverse-primary transition-all active:scale-[0.98] shadow-[0_8px_20px_rgba(229,9,20,0.2)]"
        />
      </UForm>

      <div class="relative py-4">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-surface-container-highest"></div>
        </div>
        <div class="relative flex justify-center text-label-sm uppercase">
          <span class="bg-background px-4 text-on-surface-variant">Or continue with</span>
        </div>
      </div>

      <!-- Dynamic Social Login Buttons -->
      <div class="grid grid-cols-2 gap-gutter">
        <UButton
          v-for="social in socialLogins"
          :key="social.provider"
          :icon="social.icon"
          :label="social.name"
          :disabled="isLoading"
          @click.prevent="handleSocialLogin(social.provider)"
          variant="solid"
          class="bg-surface-container-low/40 backdrop-blur-md border border-outline-variant/30 text-on-surface hover:text-primary-container hover:bg-surface-container py-3 flex justify-center transition-all active:scale-95 group font-label-md uppercase"
        />
      </div>

      <div class="text-center md:text-left pt-2">
        <p class="font-body-md text-on-surface-variant">
          New to CineReserve?
          <NuxtLink to="/signup" class="text-primary-container font-bold hover:text-primary transition-colors ml-2">
            Sign up now
          </NuxtLink>
        </p>
      </div>

    </div>
  </section>
</template>
