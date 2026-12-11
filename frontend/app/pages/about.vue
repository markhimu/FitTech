<script setup lang="ts">
import { about, hubs, vision, mission, servicePillars, operations } from '~/data/site'

useHead({
  title: 'About Us',
  meta: [{ name: 'description', content: 'Fit Tech Holdings Ltd. is a Dhaka-based knitwear partner: sourcing, design and manufacturing of knit apparel for global buyers, from concept to market-ready product.' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Welcome to Fit Tech"
      text="A Bangladesh-based knitwear partner: sourcing, design and manufacturing for global buyers."
      image="mill-looms" crumb="About Us"
    />

    <!-- overview -->
    <section class="py-20 lg:py-28">
      <div class="wrap grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <h2 v-split class="h-section">Knit apparel, from concept to market-ready product</h2>
          <p v-for="(p, i) in about.overview" :key="i" v-reveal class="mt-6 text-[17px]">{{ p }}</p>
          <div v-reveal class="mt-9 flex flex-wrap gap-2">
            <span v-for="h in hubs" :key="h" class="flex items-center gap-2 rounded-full bg-mist px-4 py-2 font-head text-[15px] font-semibold text-navy">
              <AppIcon name="pin" :size="16" class="text-leaf" /> {{ h }}
            </span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4 self-start">
          <div v-reveal="'clip'" data-reveal="clip" class="col-span-2 aspect-[16/10] overflow-hidden rounded-xl">
            <Pic v-parallax="8" name="studio" alt="Design and sampling studio with garments on a rail" sizes="(min-width:1024px) 560px, 100vw" />
          </div>
          <div v-reveal class="aspect-square overflow-hidden rounded-xl"><Pic name="yarn-cones" alt="Yarn cones in a mill" sizes="280px" /></div>
          <div v-reveal="{ delay: 0.15 }" class="flex flex-col justify-between rounded-xl bg-leaf p-6 text-white">
            <AppIcon name="globe" :size="34" />
            <div>
              <p class="font-head text-[40px] font-extrabold leading-none">2nd</p>
              <p class="mt-2 text-[15px] leading-snug text-white/90">largest apparel manufacturing hub in the world — and our home base</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- mandate & ambition -->
    <section class="relative isolate overflow-hidden bg-navy py-20 lg:py-24">
      <div class="blades absolute inset-0 -z-10" />
      <div class="wrap grid gap-6 md:grid-cols-2">
        <div v-for="(m, i) in [{ t: 'Our Vision', b: vision, icon: 'globe' }, { t: 'Our Mission', b: mission.summary, icon: 'shield' }]" :key="m.t" v-reveal="{ delay: i * 0.15 }"
             class="rounded-2xl border border-white/10 bg-white/5 p-8 sm:p-10">
          <span class="grid h-14 w-14 place-items-center rounded-xl bg-lime text-navy"><AppIcon :name="m.icon" :size="26" /></span>
          <h2 class="mt-6 text-[30px] text-white">{{ m.t }}</h2>
          <p class="mt-4 text-[18px] leading-relaxed text-white/80">{{ m.b }}</p>
        </div>
      </div>
    </section>

    <!-- what our office does -->
    <section class="py-20 lg:py-28">
      <div class="wrap">
        <div class="mx-auto max-w-2xl text-center">
          <h2 v-split class="h-section">Five commitments that guide our daily work</h2>
        </div>
        <div v-reveal class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <div v-for="s in mission.items" :key="s.title" data-stagger class="card group p-7 text-center transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <span class="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mist text-brand transition group-hover:bg-brand group-hover:text-white"><AppIcon :name="s.icon" :size="28" /></span>
            <h3 class="mt-5 text-[21px]">{{ s.title }}</h3>
            <p class="mt-2 text-[15px]">{{ s.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- people planet product -->
    <section class="bg-mist py-20 lg:py-28">
      <div class="wrap">
        <h2 v-split class="h-section max-w-2xl">Three service pillars</h2>
        <div class="mt-12 space-y-6">
          <article v-for="(p, i) in servicePillars" :key="p.title" v-reveal class="grid overflow-hidden rounded-2xl bg-white md:grid-cols-2">
            <div class="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[340px]" :class="i % 2 === 1 && 'md:order-2'">
              <div class="absolute inset-0"><Pic :name="p.image" :alt="p.title" sizes="(min-width:768px) 50vw, 100vw" /></div>
            </div>
            <div class="flex flex-col justify-center p-8 sm:p-12">
              <h3 class="text-[30px]">{{ p.title }}</h3>
              <p class="mt-4 text-[16.5px]">{{ p.text }}</p>
              <ul class="mt-6 space-y-4">
                <li v-for="pt in p.points" :key="pt.title" class="flex gap-3">
                  <span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf/15 text-leaf"><AppIcon name="check" :size="15" /></span>
                  <span><span class="block font-head text-[18px] font-semibold text-ink">{{ pt.title }}</span><span class="text-[15.5px]">{{ pt.text }}</span></span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- edge -->
    <section class="py-20 lg:py-28">
      <div class="wrap">
        <div class="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 v-split class="h-section">Operational excellence</h2>
            <p v-reveal class="mt-4 max-w-2xl text-[17px]">The discipline that turns a good sample into a good season.</p>
          </div>
        </div>
        <div v-reveal class="grid gap-x-12 gap-y-10 md:grid-cols-2">
          <div v-for="e in operations" :key="e.title" data-stagger class="flex gap-5">
            <span class="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand text-white"><AppIcon :name="e.icon" :size="26" /></span>
            <div>
              <h3 class="text-[22px]">{{ e.title }}</h3>
              <p class="mt-2">{{ e.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <StandardsStrip />
    <CtaBand />
  </div>
</template>
