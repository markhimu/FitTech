<script setup lang="ts">
import { sourcing } from '~/data/site'
// Range bars on a 0–45 day scale. dark = white text for navy sections.
defineProps<{ dark?: boolean }>()
const SCALE = 45
const ticks = [0, 7, 14, 21, 30, 45]
const pct = (d: number) => `${(d / SCALE) * 100}%`
</script>

<template>
  <div>
    <div v-for="(l, i) in sourcing.leadTimes" :key="l.route" v-reveal="{ delay: i * 0.12 }" class="mb-7 last:mb-0">
      <div class="mb-2.5 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <span class="flex -space-x-1.5">
            <img v-for="f in l.flags" :key="f" :src="`/flags/${f}.png`" alt="" width="26" height="18" class="h-[18px] w-[26px] rounded-[3px] object-cover ring-2" :class="dark ? 'ring-navy' : 'ring-white'">
          </span>
          <span class="font-head text-[17px] font-semibold" :class="dark ? 'text-white' : 'text-ink'">{{ l.route }}</span>
        </div>
        <span class="shrink-0 font-head text-[18px] font-bold" :class="dark ? 'text-lime' : 'text-brand'">{{ l.min }}–{{ l.max }} days</span>
      </div>
      <div class="relative h-3 rounded-full" :class="dark ? 'bg-white/10' : 'bg-mist'">
        <div
          v-grow="0.2 + i * 0.15"
          class="lt-bar absolute inset-y-0 rounded-full bg-gradient-to-r from-sky to-leaf"
          :style="{ left: pct(l.min), width: `calc(${pct(l.max - l.min)})` }"
        />
      </div>
      <p class="mt-2 text-[14px]" :class="dark ? 'text-white/65' : 'text-body'">{{ l.note }}</p>
    </div>
    <div class="relative mt-2 h-5 text-[12px]" :class="dark ? 'text-white/50' : 'text-body/70'">
      <span v-for="t in ticks" :key="t" class="absolute -translate-x-1/2" :style="{ left: pct(t) }">{{ t }}d</span>
    </div>
  </div>
</template>
