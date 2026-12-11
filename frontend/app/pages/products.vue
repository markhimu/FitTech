<script setup lang="ts">
import { categories, collections, gallery, productRanges, fabrics } from '~/data/site'

useHead({
  title: 'Knit Product Ranges',
  meta: [{ name: 'description', content: 'T-shirts, polos, sweatshirts, hoodies, sweaters, shorts and bottoms, womenswear and kidswear in jersey, rib, interlock, piqué, French terry, fleece and waffle knits — Fit Tech Holdings Ltd., Dhaka.' }],
})

const second: Record<string, string> = {
  tops: 'cat-tops-alt', fleece: 'cat-sweats-alt', sweaters: 'cat-sweaters-alt', bottoms: 'cat-bottoms-alt', womenswear: 'cat-women-alt', kidswear: 'cat-kids-alt',
}

const jump = [
  ...categories.map((c) => ({ label: c.title, href: `#${c.slug}` })),
  { label: 'Collections', href: '#collections' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Fabrics', href: '#fabrics' },
]

const groups = ['Kids', 'Ladies'] as const
const group = ref<(typeof groups)[number]>('Kids')
const shown = computed(() => gallery.filter((g) => g.group === group.value))
</script>

<template>
  <div>
    <PageHero
      title="Knit product ranges"
      text="Menswear, womenswear, kidswear and specialist categories in jersey, fleece, rib and sweater knits."
      image="hero-sweaters" crumb="Products"
    />

    <!-- quick jump -->
    <div class="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur md:top-[108px]">
      <div class="wrap flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
        <a v-for="j in jump" :key="j.href" :href="j.href" class="shrink-0 rounded-full border border-line px-4 py-2 font-head text-[15px] font-semibold text-navy transition hover:border-brand hover:bg-brand hover:text-white">
          {{ j.label }}
        </a>
      </div>
    </div>

    <section class="py-16 lg:py-24">
      <div class="wrap space-y-20 lg:space-y-28">
        <article v-for="(c, i) in categories" :id="c.slug" :key="c.slug" class="grid scroll-mt-44 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div class="relative" :class="i % 2 === 1 && 'lg:order-2'">
            <div v-reveal="'clip'" data-reveal="clip" class="aspect-[5/4] overflow-hidden rounded-2xl border border-line bg-white">
              <Pic v-parallax="8" :name="c.image" :alt="c.alt" sizes="(min-width:1024px) 600px, 100vw" />
            </div>
            <div v-reveal="{ delay: 0.3 }" class="absolute -bottom-6 hidden w-40 overflow-hidden rounded-xl border-[6px] border-white bg-white shadow-xl sm:block" :class="i % 2 === 1 ? '-left-6' : '-right-6'">
              <div class="aspect-square"><Pic :name="second[c.slug]!" alt="" sizes="160px" /></div>
            </div>
          </div>
          <div>
            <h2 v-split class="text-[36px] sm:text-[44px]">{{ c.title }}</h2>
            <p v-reveal class="mt-5 text-[17px]">{{ c.text }}</p>
            <ul v-reveal class="mt-7 grid gap-3 sm:grid-cols-2">
              <li v-for="it in c.items" :key="it" data-stagger class="flex items-center gap-3 rounded-lg bg-mist px-4 py-3 font-medium text-ink">
                <AppIcon name="check" :size="17" class="text-leaf" /> {{ it }}
              </li>
            </ul>
            <NuxtLink v-reveal :to="`/contact?product=${encodeURIComponent(c.title)}#quote`" class="link-arrow mt-8">Get a quote for {{ c.title.toLowerCase() }} <AppIcon name="arrow" :size="18" /></NuxtLink>
          </div>
        </article>
      </div>
    </section>

    <!-- seasonal collections -->
    <section id="collections" class="scroll-mt-44 bg-mist py-20 lg:py-28">
      <div class="wrap">
        <div class="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 v-split class="h-section max-w-2xl">Recent development collections</h2>
          <p v-reveal class="max-w-md lg:text-right">Developed ahead of season for buyers to select from, then refined to their brief, fabric and price.</p>
        </div>
        <div v-reveal class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="col in collections" :key="col.title" data-stagger class="group overflow-hidden rounded-xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div class="relative aspect-[4/3.4] overflow-hidden bg-white">
              <Pic :name="col.image" :alt="`${col.title}: ${col.label}`" sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" class="transition duration-700 group-hover:scale-105" />
              <span class="absolute left-4 top-4 rounded-md bg-navy px-3 py-1 font-head text-[14px] font-semibold text-white">{{ col.label }}</span>
            </div>
            <div class="p-6">
              <h3 class="text-[23px]">{{ col.title }}</h3>
              <p class="mt-2 text-[15px]">{{ col.text }}</p>
              <ul class="mt-4 flex flex-wrap gap-1.5">
                <li v-for="it in col.items" :key="it" class="rounded-full bg-mist px-2.5 py-1 text-[12.5px] font-medium text-navy">{{ it }}</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- product gallery -->
    <section id="gallery" class="scroll-mt-44 py-20 lg:py-28">
      <div class="wrap">
        <div class="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 v-split class="h-section max-w-2xl">Product gallery</h2>
          <div v-reveal class="flex gap-2" role="tablist" aria-label="Collection">
            <button
              v-for="g in groups" :key="g" role="tab" :aria-selected="group === g"
              class="rounded-full border px-5 py-2.5 font-head text-[16px] font-semibold transition"
              :class="group === g ? 'border-brand bg-brand text-white' : 'border-line text-navy hover:border-brand'"
              @click="group = g"
            >
              {{ g }} collection
            </button>
          </div>
        </div>
        <ul :key="group" class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <li v-for="(g, i) in shown" :key="g.name" class="gallery-in group rounded-xl border border-line bg-white p-3 transition duration-300 hover:border-brand/40 hover:shadow-lg" :style="{ animationDelay: `${i * 0.04}s` }">
            <div class="aspect-square overflow-hidden rounded-lg bg-white">
              <Pic :name="g.image" :alt="g.name" sizes="200px" class="!object-contain transition duration-500 group-hover:scale-105" />
            </div>
            <h3 class="mt-3 text-[16px] leading-tight">{{ g.name }}</h3>
            <p class="mt-1 text-[13px] leading-snug">{{ g.comp }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ranges + fabrics -->
    <section id="fabrics" class="scroll-mt-44 bg-mist py-20 lg:py-24">
      <div class="wrap grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 v-split class="h-section">Our product strength</h2>
          <p v-reveal class="mt-4">Menswear, womenswear, kidswear and specialist categories.</p>
          <div v-reveal class="mt-8 grid gap-4 sm:grid-cols-2">
            <div v-for="r in productRanges" :key="r.title" data-stagger class="card p-6">
              <h3 class="text-[21px]">{{ r.title }}</h3>
              <ul class="mt-3 space-y-2">
                <li v-for="it in r.items" :key="it" class="flex items-center gap-2.5 text-[15px]">
                  <AppIcon name="check" :size="15" class="shrink-0 text-leaf" /> {{ it }}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div>
          <h2 v-split class="h-section">Core knit fabrics</h2>
          <p v-reveal class="mt-4">Typical weights we develop and produce, and where each fabric is used.</p>
          <div v-reveal class="mt-8 overflow-hidden rounded-2xl border border-line bg-white">
            <div class="grid grid-cols-[1.1fr_0.8fr_1.4fr] gap-3 bg-navy px-5 py-4 font-head text-[15px] font-semibold text-white sm:px-7">
              <span>Fabric</span><span>Typical GSM</span><span>Common use</span>
            </div>
            <div v-for="f in fabrics" :key="f.name" data-stagger class="grid grid-cols-[1.1fr_0.8fr_1.4fr] items-center gap-3 border-b border-line px-5 py-4 last:border-0 sm:px-7">
              <span class="font-head text-[17px] font-semibold text-ink">{{ f.name }}</span>
              <span class="w-fit rounded-md bg-mist px-2.5 py-1 font-head text-[15px] font-semibold text-brand">{{ f.gsm }}</span>
              <span class="text-[15px]">{{ f.use }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaBand title="Don’t see your product listed?" text="Send us the tech pack anyway. If it is a knit we can make well in Bangladesh, our team will develop it with you." />
  </div>
</template>

<style scoped>
.gallery-in { animation: gallery-in .6s cubic-bezier(.22, 1, .36, 1) both; }
@keyframes gallery-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .gallery-in { animation: none; } }
</style>
