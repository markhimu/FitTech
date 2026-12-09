<script setup lang="ts">
import { company } from '~/data/site'
const show = ref(false)
const onScroll = () => { show.value = window.scrollY > 600 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <div class="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
    <button
      class="grid h-11 w-11 place-items-center rounded-full bg-navy text-white shadow-lg transition duration-300 hover:bg-brand"
      :class="show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'"
      aria-label="Back to top" @click="toTop"
    >
      <AppIcon name="arrow-up" :size="19" />
    </button>
    <a :href="company.whatsapp" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
       class="pulse-ring group relative isolate flex h-14 items-center gap-2 rounded-full bg-[#25d366] px-4 text-white shadow-[0_10px_25px_-8px_rgba(37,211,102,.7)] transition hover:pr-5">
      <AppIcon name="whatsapp" :size="26" />
      <span class="hidden max-w-0 overflow-hidden whitespace-nowrap font-head font-semibold transition-all duration-300 group-hover:max-w-40 sm:inline">Chat with us</span>
    </a>
  </div>
</template>
