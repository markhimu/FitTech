<script setup lang="ts">
import { development } from '~/data/site'

useHead({
  title: 'Product Development & Technical Innovation',
  meta: [{ name: 'description', content: 'Proto to TOP sampling, technical fit engineering, market and material intelligence and a curated fabric and trim library — FitTech Holdings, Dhaka.' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Product development & technical innovation"
      text="From mood board to production-ready garment, built to hit your target FOB without compromising hand-feel or construction."
      image="dev-team" crumb="Product Development"
    />

    <!-- intro -->
    <section class="py-20 lg:py-24">
      <div class="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <h2 v-split class="h-section">We translate tech packs into garments that can be made right, at your price</h2>
          <p v-reveal class="mt-6 text-[17px]">{{ development.intro }}</p>
        </div>
        <div v-reveal class="relative overflow-hidden rounded-2xl bg-navy p-8 text-white sm:p-10">
          <div class="blades absolute inset-0" />
          <div class="relative grid grid-cols-2 gap-6">
            <div v-for="s in [['Tech pack', 'file'], ['Pattern & grading', 'ruler'], ['Fabric R&D', 'layers'], ['Cost engineering', 'bolt']]" :key="s[0]">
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
          <h2 v-split class="h-section">Five approvals before bulk fabric is cut</h2>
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

    <CtaBand title="Start sampling with us" text="Share your next season’s tech packs. We will plan the critical path and the first proto with you." />
  </div>
</template>
