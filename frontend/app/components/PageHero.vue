<script setup lang="ts">
// Inner-page banner: photo, title, short line and breadcrumb.
defineProps<{ title: string; text?: string; image: string; crumb?: string }>()
</script>

<template>
  <section class="relative isolate overflow-hidden bg-navy">
    <div class="absolute inset-0 -z-10">
      <Pic :name="image" alt="" eager class="opacity-90" style="animation: kenburns 9s ease-out both" />
      <div class="absolute inset-0 bg-gradient-to-r from-ink/95 via-navy/80 to-navy/30" />
    </div>
    <svg class="pointer-events-none absolute -right-16 bottom-0 -z-10 hidden h-[120%] opacity-[0.22] md:block" viewBox="0 0 600 420" fill="none" aria-hidden="true">
      <path class="blade-float" d="M300 0l72 72L136 420H0z" fill="#27aee6" />
      <path class="blade-float blade-float-2" d="M396 120L600 420H470L326 205z" fill="#9ad03c" />
    </svg>
    <div class="wrap py-20 sm:py-24 lg:py-28">
      <nav class="mb-5 flex items-center gap-2 text-[14px] text-white/70" aria-label="Breadcrumb">
        <NuxtLink to="/" class="hover:text-white">Home</NuxtLink>
        <AppIcon name="chevron" :size="14" class="-rotate-90" />
        <span class="text-lime">{{ crumb ?? title }}</span>
      </nav>
      <h1 v-split="'now'" class="max-w-3xl text-[40px] text-white sm:text-[52px] lg:text-[60px]">{{ title }}</h1>
      <p v-if="text" v-reveal="{ delay: 0.3 }" class="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/80 sm:text-[18px]">{{ text }}</p>
    </div>
  </section>
</template>
