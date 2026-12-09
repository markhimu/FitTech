<script setup lang="ts">
import { standardsStrip } from '~/data/site'
// Standards are written out as text, not logos: the marks belong to their owners.
</script>

<template>
  <section class="border-y border-line bg-mist py-6" aria-label="Standards our partner factories work under">
    <div class="wrap flex items-center gap-6">
      <p class="hidden shrink-0 font-head text-[15px] font-semibold uppercase leading-tight tracking-wide text-navy md:block">Partner factories<br>certified to</p>
      <div class="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div class="marquee flex w-max gap-3">
          <span v-for="(s, i) in [...standardsStrip, ...standardsStrip]" :key="i" class="flex items-center gap-2 whitespace-nowrap rounded-md border border-line bg-white px-4 py-2.5 font-head text-[16px] font-semibold text-navy">
            <AppIcon name="check" :size="16" class="text-leaf" /> {{ s }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
