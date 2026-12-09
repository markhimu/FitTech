<script setup lang="ts">
import { pillars } from '~/data/site'

const active = ref(0)
const prev = ref(-1)
const DURATION = 7000
let timer: ReturnType<typeof setInterval> | undefined
const paused = ref(false)

function show(i: number) {
  if (i === active.value) return
  prev.value = active.value
  active.value = i
}
function go(i: number) {
  show(i)
  restart()
}
function restart() {
  clearInterval(timer)
  timer = setInterval(() => { if (!paused.value) show((active.value + 1) % pillars.length) }, DURATION)
}
onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))

const facts = [
  { icon: 'shield', text: 'Accord / RSC-covered factories' },
  { icon: 'pin', text: '5 production hubs' },
  { icon: 'eye', text: 'Daily floor-level QC' },
]
</script>

<template>
  <section class="relative isolate overflow-hidden bg-ink" @mouseenter="paused = true" @mouseleave="paused = false">
    <!-- slides: the incoming photo wipes in on the angle of the logo's blades -->
    <div class="absolute inset-0 -z-10">
      <div
        v-for="(p, i) in pillars" :key="p.title"
        class="absolute inset-0"
        :class="[
          i === active ? 'z-[2]' : i === prev ? 'z-[1]' : 'invisible',
          i === active && prev !== -1 && 'hero-wipe',
        ]"
      >
        <Pic :name="i === 0 ? 'floor-line' : p.image" :alt="p.headline" :eager="i === 0" :class="i === active && 'animate-[kenburns_8s_ease-out_both]'" />
      </div>
      <span v-if="prev !== -1" :key="`line-${active}`" class="hero-wipe-line absolute inset-0 z-[3] bg-lime" />
      <div class="absolute inset-0 z-[4] bg-gradient-to-r from-ink/95 via-ink/70 to-ink/10" />
      <div class="absolute inset-x-0 bottom-0 z-[4] h-48 bg-gradient-to-t from-ink/80 to-transparent" />
    </div>

    <!-- logo blades, drifting -->
    <svg class="pointer-events-none absolute -right-20 bottom-0 -z-10 hidden h-[115%] opacity-[0.18] lg:block" viewBox="0 0 600 420" fill="none" aria-hidden="true">
      <path class="hero-blade" d="M300 0l72 72L136 420H0z" fill="#27aee6" />
      <path class="hero-blade hero-blade-2" d="M396 120L600 420H470L326 205z" fill="#9ad03c" />
    </svg>

    <div class="wrap flex min-h-[calc(100svh-122px)] flex-col justify-center pb-44 pt-20 sm:pb-48 lg:min-h-[700px]">
      <h1 class="font-head text-[54px] font-extrabold leading-[1.02] tracking-[-0.02em] text-white sm:text-[78px] lg:text-[96px]">
        <span
          v-for="(p, i) in pillars" :key="p.title"
          class="mr-4 inline-block overflow-hidden pb-[0.14em] align-bottom sm:mr-6"
        >
          <span class="hero-word relative inline-block transition-colors duration-700" :class="i === active ? 'text-lime' : 'text-white'" :style="{ animationDelay: `${0.15 + i * 0.13}s` }">
            {{ p.title }}.
            <span class="absolute -bottom-[0.06em] left-0 h-[0.07em] w-[calc(100%-0.35em)] origin-left rounded-full bg-lime transition-transform duration-700 ease-out" :class="i === active ? 'scale-x-100' : 'scale-x-0'" />
          </span>
        </span>
      </h1>
      <p class="hero-rise mt-7 max-w-[620px] text-[17px] leading-relaxed text-white/85 sm:text-[19px]" style="animation-delay: .55s">
        Your dedicated apparel sourcing partner in Bangladesh—connecting global fashion brands with vetted manufacturing units, rigorous technical quality assurance, and on-time FOB delivery.
      </p>
      <div class="hero-rise mt-9 flex flex-wrap gap-3" style="animation-delay: .7s">
        <NuxtLink to="/contact#quote" class="btn-green !px-7 !py-4">Request a Quote <AppIcon name="arrow" :size="18" /></NuxtLink>
        <NuxtLink to="/products" class="btn-outline !px-7 !py-4">Explore Products</NuxtLink>
      </div>
      <ul class="hero-rise mt-10 hidden flex-wrap items-center gap-x-7 gap-y-3 text-[15px] text-white/80 sm:flex" style="animation-delay: .85s">
        <li v-for="f in facts" :key="f.text" class="flex items-center gap-2.5">
          <span class="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-lime"><AppIcon :name="f.icon" :size="16" /></span>
          {{ f.text }}
        </li>
      </ul>
    </div>

    <!-- pillar tabs -->
    <div class="hero-rise absolute inset-x-0 bottom-0" style="animation-delay: .9s">
      <div class="wrap">
        <div class="grid overflow-hidden rounded-t-xl bg-white shadow-2xl sm:grid-cols-3">
          <button
            v-for="(p, i) in pillars" :key="p.title"
            class="group relative flex flex-col justify-start px-6 py-5 text-left transition duration-300 sm:py-6 lg:px-8"
            :class="[i === active ? 'bg-white' : 'bg-mist hover:bg-white', i !== active && 'max-sm:hidden']"
            :aria-pressed="i === active" @click="go(i)"
          >
            <span class="absolute inset-x-0 top-0 h-1 bg-line">
              <span
                :key="`${active}-${i}`"
                class="block h-full origin-left bg-gradient-to-r from-sky to-leaf"
                :style="i === active ? { animation: `grow ${DURATION}ms linear both`, animationPlayState: paused ? 'paused' : 'running' } : { transform: 'scaleX(0)' }"
              />
            </span>
            <span class="flex items-baseline gap-3">
              <span class="font-head text-[15px] font-bold transition" :class="i === active ? 'text-leaf' : 'text-body/60'">{{ p.no }}</span>
              <span class="font-head text-[22px] font-bold transition" :class="i === active ? 'text-navy' : 'text-ink/70 group-hover:text-navy'">{{ p.title }}</span>
              <AppIcon name="arrow" :size="17" class="ml-auto self-center text-brand transition duration-300" :class="i === active ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'" />
            </span>
            <span class="mt-1 block text-[14.5px] leading-snug text-body">{{ p.headline }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

.hero-wipe { animation: wipe 1.3s cubic-bezier(.77, 0, .18, 1) both; }
@keyframes wipe {
  from { clip-path: polygon(120% 0, 200% 0, 200% 100%, 100% 100%); }
  to { clip-path: polygon(-20% 0, 200% 0, 200% 100%, -40% 100%); }
}
.hero-wipe-line { animation: wipe-line 1.3s cubic-bezier(.77, 0, .18, 1) both; }
@keyframes wipe-line {
  from { clip-path: polygon(120% 0, 121.2% 0, 101.2% 100%, 100% 100%); }
  to { clip-path: polygon(-20% 0, -18.8% 0, -38.8% 100%, -40% 100%); }
}

.hero-word { animation: word-rise 1.1s cubic-bezier(.22, 1, .36, 1) both; }
@keyframes word-rise { from { transform: translateY(105%); } to { transform: translateY(0); } }

.hero-rise { animation: soft-rise 1s cubic-bezier(.22, 1, .36, 1) both; }
@keyframes soft-rise { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }

.hero-blade { animation: blade-in 1.6s cubic-bezier(.22, 1, .36, 1) .3s both, drift 9s ease-in-out 2s infinite alternate; }
.hero-blade-2 { animation-delay: .5s, 2.4s; animation-duration: 1.6s, 11s; }
@keyframes blade-in { from { opacity: 0; transform: translate(90px, 40px); } to { opacity: 1; transform: none; } }
@keyframes drift { from { transform: translate(0, 0); } to { transform: translate(-14px, -10px); } }

@media (prefers-reduced-motion: reduce) {
  .hero-wipe, .hero-wipe-line, .hero-word, .hero-rise, .hero-blade { animation: none; }
  .hero-wipe-line { display: none; }
}
</style>
