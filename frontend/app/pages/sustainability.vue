<script setup lang="ts">
import { sustainability } from '~/data/site'

useHead({
  title: 'Sustainability & Compliance',
  meta: [{ name: 'description', content: 'Orders placed only with audited, Accord/RSC-covered Bangladeshi factories. Environmental criteria, worker safety and the certifications our partner mills support.' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Sustainability & compliance"
      text="We do not own factories. We use our sourcing leverage and floor-level oversight to place orders only with responsible manufacturers."
      image="cotton-field" crumb="Sustainability"
    />

    <section class="py-20 lg:py-24">
      <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 v-split class="h-section">FitTech commitment: People &amp; Planet</h2>
          <p v-reveal class="mt-6 text-[17px]">{{ sustainability.intro }}</p>
        </div>
        <div v-reveal class="space-y-4">
          <div v-for="c in sustainability.commitment" :key="c.title" data-stagger class="card flex gap-5 p-6">
            <span class="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-leaf/15 text-leaf"><AppIcon :name="c.icon" :size="24" /></span>
            <div>
              <h3 class="text-[20px]">{{ c.title }}</h3>
              <p class="mt-1.5 text-[15px]">{{ c.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- planet -->
    <section class="relative isolate overflow-hidden py-20 lg:py-28">
      <div class="absolute inset-0 -z-10">
        <Pic name="solar-roofs" alt="" />
        <div class="absolute inset-0 bg-gradient-to-r from-ink/95 via-navy/90 to-navy/70" />
      </div>
      <div class="wrap">
        <h2 v-split class="h-section max-w-3xl text-white">Environmental criteria for partner factories</h2>
        <p v-reveal class="mt-4 max-w-2xl text-white/75">To lower the environmental footprint of every order produced in Bangladesh, we evaluate and prioritize manufacturing units demonstrating measurable resource stewardship.</p>
        <div v-reveal class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="p in sustainability.planet" :key="p.title" data-stagger class="rounded-xl border border-white/15 bg-white/10 p-6 backdrop-blur transition hover:bg-white/15">
            <span class="grid h-12 w-12 place-items-center rounded-lg bg-lime text-navy"><AppIcon :name="p.icon" :size="24" /></span>
            <h3 class="mt-5 text-[20px] text-white">{{ p.title }}</h3>
            <p class="mt-2 text-[14.5px] text-white/75">{{ p.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- people -->
    <section class="py-20 lg:py-28">
      <div class="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div class="lg:sticky lg:top-32 lg:self-start">
          <h2 v-split class="h-section">Worker safety &amp; ethical governance</h2>
          <p v-reveal class="mt-5">Our compliance team conducts regular factory assessments and unannounced floor checks to verify that partner units uphold these standards.</p>
          <div v-reveal="'clip'" data-reveal="clip" class="mt-8 aspect-[16/11] overflow-hidden rounded-2xl">
            <Pic v-parallax="8" name="floor-line" alt="Workers on a garment production line" sizes="(min-width:1024px) 520px, 100vw" />
          </div>
        </div>
        <div class="space-y-5">
          <div v-for="(p, i) in sustainability.people" :key="p.title" v-reveal class="card relative overflow-hidden p-7 sm:p-8">
            <span class="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-brand to-leaf" />
            <h3 class="text-[22px]">{{ p.title }}</h3>
            <p class="mt-3">{{ p.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- standards table -->
    <section class="bg-mist py-20 lg:py-24">
      <div class="wrap">
        <div class="mx-auto max-w-2xl text-center">
          <h2 v-split class="h-section">Audit standards our partners support</h2>
          <p v-reveal class="mt-4">Our vetted Bangladeshi partner factories and mills support full chain-of-custody documentation (Transaction Certificates) and leading international compliance frameworks.</p>
        </div>
        <div v-reveal class="mt-12 overflow-hidden rounded-2xl border border-line bg-white">
          <div v-for="s in sustainability.standards" :key="s.title" data-stagger class="grid gap-3 border-b border-line p-6 last:border-0 md:grid-cols-[320px_1fr] md:items-center md:px-8">
            <h3 class="text-[19px]">{{ s.title }}</h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="it in s.items" :key="it" class="flex items-center gap-1.5 rounded-md bg-mist px-3 py-1.5 font-head text-[15px] font-semibold text-navy">
                <AppIcon name="check" :size="15" class="text-leaf" /> {{ it }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaBand title="Need audit reports for a factory?" text="Tell us which certifications your program requires and we will shortlist partner units that hold them." />
  </div>
</template>
