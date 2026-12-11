<script setup lang="ts">
import { company, hubs } from '~/data/site'

useHead({
  title: 'Contact Us & Request a Quote',
  meta: [{ name: 'description', content: 'Contact Fit Tech Holdings Ltd., knitwear sourcing, design and manufacturing in Uttara, Dhaka. Email salekin@fittechholdings.com or call +880 1323-001133.' }],
})

const cards = [
  { icon: 'mail', title: 'Email', lines: [company.email], href: `mailto:${company.email}` },
  { icon: 'phone', title: 'Phone', lines: [company.phone, company.contactPerson], href: company.phoneHref },
  { icon: 'pin', title: 'Head office', lines: company.address },
]
</script>

<template>
  <div>
    <PageHero
      title="Let’s knit your next season together"
      text="Tech pack, reference sample or just a target price — send what you have and our merchandising team will take it from there."
      image="fabric-studio" crumb="Contact"
    />

    <section class="relative -mt-px bg-mist py-14">
      <div class="wrap grid gap-4 md:grid-cols-[1fr_1fr_1.5fr]">
        <component :is="c.href ? 'a' : 'div'" v-for="c in cards" :key="c.title" v-reveal :href="c.href" class="card group flex items-center gap-4 p-6 transition hover:border-brand/40 hover:shadow-lg">
          <span class="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-brand text-white transition group-hover:bg-leaf"><AppIcon :name="c.icon" :size="22" /></span>
          <span>
            <span class="block font-head text-[18px] font-bold text-ink">{{ c.title }}</span>
            <span v-for="l in c.lines" :key="l" class="block text-[15px]">{{ l }}</span>
          </span>
        </component>
      </div>
    </section>

    <section id="quote" class="scroll-mt-32 py-20 lg:py-24">
      <div class="wrap grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div class="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(7,27,61,.25)] sm:p-10">
          <h2 class="text-[32px] sm:text-[38px]">Request a quote</h2>
          <p class="mb-8 mt-2">Fields marked * are required.</p>
          <QuoteForm />
        </div>

        <aside class="space-y-6">
          <div class="relative overflow-hidden rounded-2xl bg-navy p-8 text-white">
            <div class="blades absolute inset-0" />
            <div class="relative">
              <h3 class="text-[24px] text-white">What happens next</h3>
              <ol class="mt-6 space-y-5">
                <li v-for="(s, i) in ['A merchandiser reviews your tech pack and target price.', 'We propose fabrics and factories that fit the product and MOQ.', 'You receive costing and a sampling plan for approval.']" :key="s" class="flex gap-4">
                  <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime font-head font-bold text-navy">{{ i + 1 }}</span>
                  <span class="text-white/85">{{ s }}</span>
                </li>
              </ol>
            </div>
          </div>
          <a :href="company.whatsapp" target="_blank" rel="noopener" class="flex items-center gap-4 rounded-2xl bg-[#25d366] p-6 text-white transition hover:brightness-95">
            <AppIcon name="whatsapp" :size="34" />
            <span><span class="block font-head text-[20px] font-bold">Prefer WhatsApp?</span><span class="text-[14.5px] text-white/90">Message our merchandising team directly.</span></span>
          </a>
          <div class="card p-6">
            <h3 class="text-[19px]">Where our teams work</h3>
            <div class="mt-4 flex flex-wrap gap-2">
              <span v-for="h in hubs" :key="h" class="tag">{{ h }}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- map -->
    <section class="h-[380px] bg-mist">
      <iframe
        title="Fit Tech Holdings Ltd. — Uttara, Dhaka"
        :src="`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=16&output=embed`"
        class="h-full w-full border-0 grayscale-[40%]" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
      />
    </section>
  </div>
</template>
