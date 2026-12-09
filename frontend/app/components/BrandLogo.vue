<script setup lang="ts">
// The triangle mark is the client's own artwork; the wordmark is set in Barlow to match it.
defineProps<{ light?: boolean }>()
</script>

<template>
  <NuxtLink to="/" class="group flex items-center gap-3" aria-label="Fit Tech Holdings Ltd. — home">
    <img src="/images/logo-mark.png" alt="" width="64" height="40" class="h-10 w-auto sm:h-11">
    <span class="leading-none">
      <span class="block font-head text-[19px] font-extrabold tracking-[0.01em] sm:text-[21px]">
        <span :class="light ? 'text-white' : 'text-navy'">FIT TECH</span>
        <span :class="light ? 'text-sky' : 'text-brand'"> HOLDINGS</span>
      </span>
      <span class="mt-1 block text-[10.5px] italic tracking-[0.14em] sm:text-[11px]" :class="light ? 'text-white/60' : 'text-navy/70'">
        Sourcing Beyond Boundaries
      </span>
    </span>
  </NuxtLink>
</template>
