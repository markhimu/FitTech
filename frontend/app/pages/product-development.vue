<script setup lang="ts">
import { development } from '~/data/site'

useHead({
  title: 'Design & Development',
  meta: [{ name: 'description', content: 'Trend insight, knit fabric development and sampling ahead of season, from concept sketch and tech pack to sealed sample — Fit Tech Holdings Ltd., Dhaka.' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Design & development"
      text="Where trend research becomes sample-ready knitwear, built to your target price without giving up handfeel or construction."
      image="dev-team" crumb="Design & Development"
    />

    <!-- intro -->
    <section class="py-20 lg:py-24">
      <div class="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <h2 v-split class="h-section">Where trend research becomes sample-ready knitwear</h2>
          <p v-reveal class="mt-6 text-[17px]">{{ development.intro }}</p>
        </div>
        <div v-reveal class="relative overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10">
          <div class="blades absolute inset-0" />
          <div class="relative grid grid-cols-2 gap-6">
            <div v-for="s in [['Trend insight', 'globe'], ['Fabric development', 'layers'], ['Tech pack & pattern', 'ruler'], ['Sealed sample', 'check']]" :key="s[0]">
              <span class="grid h-12 w-12 place-items-center rounded-lg bg-white/10 text-lime"><AppIcon :name="s[1]!" :size="24" /></span>
              <p class="mt-3 font-head text-[18px] font-semibold">{{ s[0] }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- sampling critical path -->
    <section class="bg-mist py-20 lg:py-24">
      <div class="wrap">
        <div class="max-w-2xl">
          <h2 v-split class="h-section">Sampling ahead of season, five approvals before bulk</h2>
        </div>
        <ol v-reveal class="mt-12 grid gap-4 md:grid-cols-5">
          <li v-for="(s, i) in development.samples" :key="s.code" data-stagger class="relative rounded-xl border border-line bg-white p-6">
            <span class="absolute right-5 top-5 font-head text-[14px] font-bold text-body/40">{{ i + 1 }}/5</span>
            <span class="inline-block rounded-md px-3 py-1 font-head text-[18px] font-extrabold text-white" :class="i === 4 ? 'bg-leaf' : 'bg-brand'">{{ s.code }}</span>
            <h3 class="mt-4 text-[19px]">{{ s.name }}</h3>
            <p class="mt-2 text-[14.5px]">{{ s.text }}</p>
            <span v-if="i < 4" class="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow md:grid"><AppIcon name="arrow" :size="14" /></span>
          </li>
        </ol>
      </div>
    </section>

    <!-- three blocks -->
    <section class="py-20 lg:py-28">
      <div class="wrap space-y-20">
        <div v-for="(b, i) in development.blocks" :key="b.title" class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div v-reveal="'clip'" data-reveal="clip" class="aspect-[16/11] overflow-hidden rounded-2xl" :class="i % 2 === 1 && 'lg:order-2'">
            <Pic v-parallax="8" :name="b.image" :alt="b.title" sizes="(min-width:1024px) 600px, 100vw" />
          </div>
          <div>
            <h2 v-split class="text-[32px] sm:text-[38px]">{{ b.title }}</h2>
            <p v-reveal class="mt-5 text-[17px]">{{ b.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <CtaBand title="Start sampling with us" text="Share your next season’s brief or tech packs. We will develop the fabric and plan the first proto with you." />
  </div>
</template>
