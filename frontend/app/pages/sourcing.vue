<script setup lang="ts">
import { sourcing } from '~/data/site'

useHead({
  title: 'Sourcing & Supply Chain Management',
  meta: [{ name: 'description', content: 'Fabric, yarn, trims and packaging sourcing for Bangladesh production: local mills, imports from China, India, Taiwan and Turkey, traceability standards and lead times.' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Sourcing & supply chain management"
      text="Fabrics, yarns, trims and export packaging—verified before they enter the cutting room."
      image="port-crane" crumb="Sourcing & Supply Chain"
    />

    <section class="py-20 lg:py-24">
      <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 v-split class="h-section">Keeping bulk production in Bangladesh on schedule</h2>
        </div>
        <div>
          <p v-reveal class="text-[17px]">{{ sourcing.intro }}</p>
          <div v-reveal class="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div v-for="c in ['GSM', 'Colorfastness', 'Shrinkage', 'Transaction Certificates']" :key="c" data-stagger class="rounded-lg border border-line p-4 text-center">
              <AppIcon name="check" class="mx-auto text-leaf" />
              <p class="mt-2 font-head text-[15px] font-semibold leading-tight text-ink">{{ c }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 01 origins -->
    <section class="bg-mist py-20 lg:py-24">
      <div class="wrap">
        <h2 v-split class="h-section">Fabric &amp; yarn sourcing origins</h2>
        <p v-reveal class="mt-4 max-w-3xl text-[17px]">We balance local Bangladeshi mill efficiency with regional and offshore imports delivered directly via Chattogram Port or Benapole Land Port.</p>
        <div class="mt-10 grid gap-6 lg:grid-cols-2">
          <div v-for="(o, i) in sourcing.origins" :key="o.region" v-reveal="{ delay: i * 0.12 }" class="overflow-hidden rounded-2xl bg-white">
            <div class="relative h-48">
              <Pic :name="i === 0 ? 'mill-looms' : 'port-ship'" alt="" sizes="(min-width:1024px) 600px, 100vw" />
              <div class="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <div class="absolute bottom-4 left-6 flex gap-2">
                <img v-for="f in o.flags" :key="f" :src="`/flags/${f}.png`" :alt="f.toUpperCase()" width="40" height="27" class="h-[27px] w-10 rounded-[3px] object-cover shadow">
              </div>
            </div>
            <div class="p-7">
              <p class="text-[14px] font-semibold uppercase tracking-wide text-brand">{{ o.label }}</p>
              <h3 class="mt-1 text-[24px]">{{ o.region }}</h3>
              <p class="mt-3">{{ o.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 02 materials -->
    <section class="py-20 lg:py-24">
      <div class="wrap">
        <h2 v-split class="h-section">Core material &amp; trim categories</h2>
        <div v-reveal class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="m in sourcing.materials" :key="m.title" data-stagger class="group overflow-hidden rounded-xl border border-line bg-white">
            <div class="aspect-[4/3] overflow-hidden"><Pic :name="m.image" :alt="m.title" sizes="(min-width:1024px) 300px, 50vw" class="transition duration-700 group-hover:scale-110" /></div>
            <div class="p-6">
              <h3 class="text-[20px]">{{ m.title }}</h3>
              <p class="mt-2 text-[14.5px]">{{ m.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 03 traceability + 04 lead times -->
    <section class="relative isolate overflow-hidden bg-navy py-20 text-white lg:py-24">
      <div class="blades absolute inset-0 -z-10" />
      <div class="wrap grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 v-split class="h-section text-white">Raw material traceability &amp; compliance</h2>
          <p v-reveal class="mt-4 text-white/75">We verify chain-of-custody documentation and chemical safety across all local and imported inputs used in our partner factories.</p>
          <div v-reveal class="mt-8 space-y-4">
            <div v-for="t in sourcing.traceability" :key="t.title" data-stagger class="rounded-xl border border-white/10 bg-white/5 p-5">
              <h3 class="text-[18px] text-white">{{ t.title }}</h3>
              <div class="mt-3 flex flex-wrap gap-2">
                <span v-for="it in t.items" :key="it" class="rounded-full bg-white/10 px-3 py-1 text-[13.5px] text-white/90">{{ it }}</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 v-split class="h-section text-white">Material lead times into Bangladesh</h2>
          <p v-reveal class="mt-4 text-white/75">Synchronizing local mill bookings with regional imports keeps your TNA calendar predictable.</p>
          <div class="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <LeadTimeChart dark />
          </div>
        </div>
      </div>
    </section>

    <!-- 05 sustainable programs -->
    <section class="py-20 lg:py-24">
      <div class="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div v-reveal="'clip'" data-reveal="clip" class="aspect-[16/11] overflow-hidden rounded-2xl">
          <Pic v-parallax="8" name="cotton-close" alt="Cotton bolls ready for harvest" sizes="(min-width:1024px) 600px, 100vw" />
        </div>
        <div>
          <h2 v-split class="h-section">Sustainable material programs</h2>
          <p v-reveal class="mt-5 text-[17px]">{{ sourcing.sustainable }}</p>
          <NuxtLink v-reveal to="/sustainability" class="link-arrow mt-7">Sustainability &amp; compliance <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
