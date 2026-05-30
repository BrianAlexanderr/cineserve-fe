<script setup lang="ts">
import type { Form } from "#ui/types";
import type { RegisterSchema } from "~/utils/validation";
import { registerSchema } from "~/utils/validation";

const emit = defineEmits<{
  submit: [payload: RegisterSchema]
}>()

const form = ref<Form<RegisterSchema>>()
const showPassword = ref(false)
const showConfirmPassword = ref(false)

const formState = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false
})

const handleSubmit = () => {
  emit('submit', formState)
}
</script>

<template>
  <UForm ref="form" :schema="registerSchema" :state="formState" @submit="handleSubmit" class="space-y-3">
    <UFormField name="fullName">
      <template #label><span class="font-label-sm text-on-surface-variant mb-0.5 uppercase tracking-widest text-[10px]">Full Name</span></template>
      <UInput
        v-model="formState.fullName"
        @focus="form?.clear('fullName')"
        placeholder="Enter your full name"
        variant="none"
        class="w-full"
        :ui="{ root: 'w-full', base: 'w-full bg-transparent border-t-0 border-x-0 border-b border-surface-container-highest px-0 py-1 text-on-surface text-sm focus:border-primary-container transition-colors placeholder:text-gray-500 !ring-0 !shadow-none' }"
      />
    </UFormField>

    <UFormField name="email">
      <template #label><span class="font-label-sm text-on-surface-variant mb-0.5 uppercase tracking-widest text-[10px]">Email Address</span></template>
      <UInput
        v-model="formState.email"
        @focus="form?.clear('email')"
        type="email"
        placeholder="you@example.com"
        variant="none"
        class="w-full"
        :ui="{ root: 'w-full', base: 'w-full bg-transparent border-t-0 border-x-0 border-b border-surface-container-highest px-0 py-1 text-on-surface text-sm focus:border-primary-container transition-colors placeholder:text-gray-500 !ring-0 !shadow-none' }"
      />
    </UFormField>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <UFormField name="password">
        <template #label><span class="font-label-sm text-on-surface-variant mb-0.5 uppercase tracking-widest text-[10px]">Password</span></template>
        <UInput
          v-model="formState.password"
          @focus="form?.clear('password')"
          :type="showPassword ? 'text' : 'password'"
          placeholder="••••••••"
          variant="none"
          class="w-full"
          :ui="{ root: 'w-full', base: 'w-full bg-transparent border-t-0 border-x-0 border-b border-surface-container-highest px-0 py-1 text-on-surface text-sm focus:border-primary-container transition-colors placeholder:text-gray-500 !ring-0 !shadow-none', trailing: 'flex items-center' }"
        >
          <template #trailing>
            <UButton variant="ghost" :icon="showPassword ? 'i-material-symbols-visibility-off-outline' : 'i-material-symbols-visibility-outline'" class="text-gray-400 hover:text-white transition-colors p-0.5" @click.prevent="showPassword = !showPassword" />
          </template>
        </UInput>
      </UFormField>

      <UFormField name="confirmPassword">
        <template #label><span class="font-label-sm text-on-surface-variant mb-0.5 uppercase tracking-widest text-[10px]">Confirm Password</span></template>
        <UInput
          v-model="formState.confirmPassword"
          @focus="form?.clear('confirmPassword')"
          :type="showConfirmPassword ? 'text' : 'password'"
          placeholder="••••••••"
          variant="none"
          class="w-full"
          :ui="{ root: 'w-full', base: 'w-full bg-transparent border-t-0 border-x-0 border-b border-surface-container-highest px-0 py-1 text-on-surface text-sm focus:border-primary-container transition-colors placeholder:text-gray-500 !ring-0 !shadow-none', trailing: 'flex items-center' }"
        >
          <template #trailing>
            <UButton variant="ghost" :icon="showConfirmPassword ? 'i-material-symbols-visibility-off-outline' : 'i-material-symbols-visibility-outline'" class="text-gray-400 hover:text-white transition-colors p-0.5" @click.prevent="showConfirmPassword = !showConfirmPassword" />
          </template>
        </UInput>
      </UFormField>
    </div>

    <UFormField name="terms">
      <UCheckbox v-model="formState.terms" @change="form?.clear('terms')" :ui="{ base: 'w-3.5 h-3.5 bg-transparent border-gray-600 text-red-600 focus:ring-red-600 rounded-sm' }">
        <template #label>
          <span class="font-label-md text-[11px] text-gray-300 leading-none">
            I agree to the <NuxtLink to="/terms" class="text-red-500 hover:text-red-400 transition-colors">Terms</NuxtLink> & <NuxtLink to="/privacy" class="text-red-500 hover:text-red-400 transition-colors">Privacy</NuxtLink>.
          </span>
        </template>
      </UCheckbox>
    </UFormField>

    <UButton
      type="submit"
      label="Join the Premiere"
      class="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg transition-all active:scale-[0.98] uppercase tracking-wide flex justify-center text-xs mt-1"
    />
  </UForm>
</template>
