<script setup lang="ts">
import { categories } from '~/data/site'

useHead({
  title: 'Product Categories',
  meta: [{ name: 'description', content: 'Knitwear, wovens, denim, sweaters, activewear and kidswear sourced and produced in audited Bangladeshi factories by Fit Tech Holdings Ltd..' }],
})

const second: Record<string, string> = {
  knitwear: 'cat-knit-alt', wovens: 'cat-woven-alt', sweaters: 'cat-sweater-alt', kidswear: 'cat-kids-alt', denim: 'floor-machine', activewear: 'fabric-shelves',
}
</script>

<template>
  <div>
    <PageHero
      title="Product categories"
      text="We manage end-to-end development and bulk production across six core apparel divisions."
      image="rack" crumb="Products"
    />

    <!-- quick jump -->
    <div class="sticky top-[68px] z-30 border-b border-line bg-white/95 backdrop-blur md:top-[108px]">
      <div class="wrap flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
        <a v-for="c in categories" :key="c.slug" :href="`#${c.slug}`" class="shrink-0 rounded-full border border-line px-4 py-2 font-head text-[15px] font-semibold text-navy transition hover:border-brand hover:bg-brand hover:text-white">
          {{ c.title }}
        </a>
      </div>
    </div>

    <section class="py-16 lg:py-24">
      <div class="wrap space-y-20 lg:space-y-28">
        <article v-for="(c, i) in categories" :id="c.slug" :key="c.slug" class="grid scroll-mt-44 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div class="relative" :class="i % 2 === 1 && 'lg:order-2'">
            <div v-reveal="'clip'" data-reveal="clip" class="aspect-[5/4] overflow-hidden rounded-2xl">
              <Pic v-parallax="8" :name="c.image" :alt="c.alt" sizes="(min-width:1024px) 600px, 100vw" />
            </div>
            <div v-reveal="{ delay: 0.3 }" class="absolute -bottom-6 hidden w-40 overflow-hidden rounded-xl border-[6px] border-white shadow-xl sm:block" :class="i % 2 === 1 ? '-left-6' : '-right-6'">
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

    <CtaBand title="Don’t see your product listed?" text="Send us the tech pack anyway. If it can be made well in Bangladesh, our team will find the right unit for it." />
  </div>
</template>
