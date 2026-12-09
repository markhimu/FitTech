<script setup lang="ts">
import { company } from '~/data/site'
withDefaults(defineProps<{ title?: string; text?: string }>(), {
  title: 'Have a tech pack ready? Let’s cost it.',
  text: 'Send us your tech pack, target FOB and quantities. Our merchandising team will come back with factory options, costing and a sampling plan.',
})
</script>

<template>
  <section class="sheen relative isolate overflow-hidden bg-brand">
    <div class="absolute inset-0 -z-10">
      <Pic name="thread-wall" alt="" class="opacity-25 mix-blend-luminosity" />
      <div class="absolute inset-0 bg-gradient-to-r from-navy via-brand/90 to-brand/70" />
    </div>
    <div class="wrap flex flex-col items-start justify-between gap-8 py-14 lg:flex-row lg:items-center lg:py-16">
      <div v-reveal class="max-w-2xl">
        <h2 class="text-[30px] text-white sm:text-[38px]">{{ title }}</h2>
        <p class="mt-3 text-[17px] text-white/85">{{ text }}</p>
      </div>
      <div v-reveal="{ delay: 0.15 }" class="flex flex-wrap gap-3">
        <NuxtLink to="/contact#quote" class="btn-green">Request a Quote <AppIcon name="arrow" :size="18" /></NuxtLink>
        <a :href="`mailto:${company.email}`" class="btn-outline"><AppIcon name="mail" :size="18" /> Email us</a>
      </div>
    </div>
  </section>
</template>
