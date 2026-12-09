<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>()
useHead({ title: props.error?.statusCode === 404 ? 'Page not found' : 'Something went wrong' })
</script>

<template>
  <div>
    <SiteHeader />
    <main class="relative overflow-hidden bg-mist">
      <div class="blades absolute inset-0" />
      <div class="wrap relative flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p class="font-head text-[120px] font-extrabold leading-none text-brand/15">{{ error?.statusCode ?? 500 }}</p>
        <h1 class="-mt-6 text-[40px]">{{ error?.statusCode === 404 ? 'This page is not on our cutting table.' : 'Something went wrong.' }}</h1>
        <p class="mt-3 max-w-lg">The page you were looking for has moved or never existed. Try the products page, or get in touch with our team.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <button class="btn-blue" @click="clearError({ redirect: '/' })">Back to home</button>
          <button class="btn-ghost" @click="clearError({ redirect: '/products' })">View products</button>
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
