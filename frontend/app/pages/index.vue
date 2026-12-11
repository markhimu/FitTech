<script setup lang="ts">
import { company, categories, edge, process, sourcing, about, hubs, servicePillars } from '~/data/site'

useHead({
  title: 'Knitwear Sourcing, Design & Manufacturing in Bangladesh',
  titleTemplate: '%s | Fit Tech Holdings Ltd.',
  meta: [{ name: 'description', content: 'Fit Tech Holdings Ltd. is a Dhaka-based knitwear partner: T-shirts, polos, sweatshirts, hoodies, sweaters, bottoms, womenswear and kidswear from concept to market-ready product.' }],
})

const stats = [
  { value: '7', label: 'Core knit fabrics', sub: 'Jersey, rib, interlock, piqué, terry, fleece, waffle' },
  { value: '120–400', label: 'GSM range', sub: 'From fine single jersey to brushed fleece', static: true },
  { value: '4', label: 'Product ranges', sub: 'Men, women, kids & baby, specialist' },
  { value: '100%', label: 'Compliant factories', sub: 'Buyer social, environmental & safety standards' },
]

const ribbon = [
  { image: 'cotton-field', title: 'Cotton & fibre' },
  { image: 'yarn-cones', title: 'Yarn' },
  { image: 'mill-looms', title: 'Knitting & dyeing' },
  { image: 'fabric-shelves', title: 'Fabric & trims' },
  { image: 'studio', title: 'Design & sampling' },
  { image: 'floor-line', title: 'Cut & sew' },
  { image: 'floor-sewing', title: 'Inline QC' },
  { image: 'port-ship', title: 'Shipment' },
]

// mosaic spans for the six product cards (12-col grid on desktop)
const spans = ['lg:col-span-5', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-5']
</script>

<template>
  <div>
    <HomeHeroSlider />

    <!-- ===== Who we are ===== -->
    <section class="py-20 lg:py-28">
      <div class="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div class="relative pb-10 pr-6 sm:pr-16">
          <div v-reveal="'clip'" data-reveal="clip" class="aspect-[4/3.6] overflow-hidden rounded-xl">
            <Pic v-parallax="10" name="office" alt="Fit Tech Holdings office reception in Uttara, Dhaka" sizes="(min-width:1024px) 560px, 100vw" />
          </div>
          <div v-reveal="{ delay: 0.3 }" class="absolute bottom-0 right-0 w-[46%] overflow-hidden rounded-xl border-[6px] border-white shadow-xl">
            <div class="aspect-square"><Pic name="studio-wall" alt="Knit samples on a display wall" sizes="260px" /></div>
          </div>
          <div v-reveal="{ delay: 0.45 }" class="absolute -left-3 top-8 rounded-xl bg-navy px-5 py-4 text-white shadow-xl sm:-left-6">
            <div class="flex items-center gap-3">
              <img src="/flags/bd.png" alt="" width="40" height="26" class="h-[26px] w-10 rounded-[3px] object-cover">
              <div>
                <p class="font-head text-[26px] font-extrabold leading-none text-lime">No. 2</p>
                <p class="text-[13px] leading-tight text-white/80">apparel manufacturing<br>hub in the world</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 v-split class="h-section">One accountable knitwear partner, from concept to market-ready product</h2>
          <p v-reveal class="mt-6 text-[17px]">{{ about.overview[0] }}</p>
          <ul v-reveal class="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            <li v-for="t in ['Trend insight & design', 'Fabric development', 'Sampling ahead of season', 'QC before shipment']" :key="t" data-stagger class="flex items-center gap-3 font-medium text-ink">
              <span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf/15 text-leaf"><AppIcon name="check" :size="15" /></span>{{ t }}
            </li>
          </ul>
          <div v-reveal class="mt-9 flex flex-wrap items-center gap-6">
            <NuxtLink to="/about" class="btn-blue">More about us <AppIcon name="arrow" :size="18" /></NuxtLink>
            <a :href="company.phoneHref" class="flex items-center gap-3">
              <span class="grid h-12 w-12 place-items-center rounded-full bg-mist text-brand"><AppIcon name="phone" /></span>
              <span class="leading-tight"><span class="block text-[13px]">Talk to a merchandiser</span><span class="font-head text-[18px] font-bold text-ink">{{ company.phone }}</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== Stats ===== -->
    <section class="relative isolate overflow-hidden bg-navy">
      <div class="absolute inset-0 -z-10 overflow-hidden">
        <Pic v-parallax="16" name="mill-looms" alt="" class="opacity-[0.18]" />
        <div class="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/75" />
      </div>
      <div class="blades absolute inset-0 -z-10" />
      <div class="wrap grid grid-cols-2 gap-x-6 divide-white/10 py-10 sm:py-12 lg:grid-cols-4 lg:gap-x-0 lg:divide-x">
        <div v-for="(s, i) in stats" :key="s.label" v-reveal="{ delay: i * 0.1 }" class="px-2 py-5 lg:px-8 lg:first:pl-0">
          <p v-if="s.static" class="font-head text-[36px] font-extrabold leading-none text-white sm:text-[48px]">{{ s.value }}</p>
          <p v-else v-count class="font-head text-[36px] font-extrabold leading-none text-white sm:text-[48px]">{{ s.value }}</p>
          <span v-grow="0.2 + i * 0.12" class="mt-4 block h-[3px] w-12 rounded-full bg-gradient-to-r from-sky to-lime" />
          <p class="mt-3 font-head text-[19px] font-semibold text-lime">{{ s.label }}</p>
          <p class="mt-1 text-[14px] text-white/65">{{ s.sub }}</p>
        </div>
      </div>
    </section>

    <!-- ===== Products ===== -->
    <section class="bg-mist py-20 lg:py-28">
      <div class="wrap">
        <div class="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div class="max-w-2xl">
            <h2 v-split class="h-section">Knit product ranges for men, women and kids</h2>
          </div>
          <p v-reveal class="max-w-md lg:text-right">From single jersey tees to brushed fleece sets and 7-gauge sweaters, developed and produced in factories matched to the product.</p>
        </div>

        <div v-reveal class="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <NuxtLink
            v-for="(c, i) in categories" :key="c.slug" :to="`/products#${c.slug}`" data-stagger
            class="group relative h-[340px] overflow-hidden rounded-xl bg-navy lg:h-[380px]" :class="spans[i]"
          >
            <Pic :name="c.image" :alt="c.alt" sizes="(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw" class="transition duration-[900ms] ease-out group-hover:scale-110" />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent transition duration-500 group-hover:from-navy/95 group-hover:via-navy/60" />
            <span class="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition duration-300 group-hover:rotate-[-45deg] group-hover:bg-leaf">
              <AppIcon name="arrow" :size="19" />
            </span>
            <div class="absolute inset-x-0 bottom-0 p-6">
              <h3 class="text-[26px] text-white">{{ c.title }}</h3>
              <div class="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
                <div class="overflow-hidden">
                  <ul class="flex flex-wrap gap-1.5 pt-3">
                    <li v-for="it in c.items.slice(0, 4)" :key="it" class="rounded-full bg-white/15 px-2.5 py-1 text-[12.5px] text-white backdrop-blur">{{ it }}</li>
                  </ul>
                </div>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ===== Fibre to shipment ribbon ===== -->
    <section class="overflow-hidden py-20 lg:py-24">
      <div class="wrap mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <h2 v-split class="h-section max-w-2xl">From fibre to shipment, managed in Bangladesh</h2>
        <p v-reveal class="max-w-md lg:text-right">Yarn, fabric, design and production brought together, so you deal with one partner from fibre to Chattogram Port.</p>
      </div>
      <div v-reveal class="relative [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <ul class="ribbon flex w-max gap-5">
          <li v-for="(r, i) in [...ribbon, ...ribbon]" :key="i" class="group relative h-[300px] w-[260px] shrink-0 overflow-hidden rounded-xl sm:h-[340px] sm:w-[300px]" :aria-hidden="i >= ribbon.length">
            <Pic :name="r.image" :alt="r.title" sizes="300px" class="transition duration-700 group-hover:scale-110" />
            <div class="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <div class="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5">
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime font-head text-[15px] font-bold text-navy">{{ (i % ribbon.length) + 1 }}</span>
              <span class="font-head text-[20px] font-bold leading-tight text-white">{{ r.title }}</span>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- ===== The FitTech Edge ===== -->
    <section class="border-t border-line py-20 lg:py-28">
      <div class="wrap grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div class="relative">
          <div class="lg:sticky lg:top-32">
            <h2 v-split class="h-section">Why partner with Fit Tech</h2>
            <p v-reveal class="mt-5 text-[17px]">A team focused on knit fabric, fit and finish, costing every style carefully and placing orders only where compliance is a condition, not an option.</p>
            <div v-reveal class="relative mt-9 overflow-hidden rounded-xl">
              <div class="aspect-[16/11]"><Pic v-parallax="8" name="floor-machine" alt="Close-up of a sewing machine stitching a seam" sizes="(min-width:1024px) 520px, 100vw" /></div>
              <div class="absolute bottom-4 left-4 right-4 flex items-center gap-4 rounded-lg bg-white/95 p-4 backdrop-blur sm:right-auto">
                <span class="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-leaf text-white"><AppIcon name="pin" /></span>
                <div>
                  <p class="font-head text-[16px] font-bold leading-tight text-ink">Teams inside partner units</p>
                  <p class="text-[13.5px]">{{ hubs.join(' · ') }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="grid content-start gap-5 sm:grid-cols-2">
          <div
            v-for="(e, i) in edge" :key="e.title" v-reveal="{ delay: (i % 2) * 0.12 }"
            class="card group relative overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_20px_40px_-20px_rgba(10,108,192,.35)]"
            :class="i % 2 === 1 && 'sm:translate-y-10 sm:hover:translate-y-9'"
          >
            <span class="absolute -right-3 -top-4 font-head text-[86px] font-extrabold leading-none text-mist transition group-hover:text-brand/10">0{{ i + 1 }}</span>
            <span class="relative grid h-14 w-14 place-items-center rounded-xl bg-brand text-white transition duration-500 group-hover:-rotate-[8deg] group-hover:scale-110 group-hover:bg-leaf"><AppIcon :name="e.icon" :size="26" /></span>
            <h3 class="relative mt-6 text-[22px]">{{ e.title }}</h3>
            <p class="relative mt-3 text-[15.5px]">{{ e.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== Process ===== -->
    <section class="relative overflow-hidden bg-mist py-20 lg:py-28">
      <div class="wrap">
        <div class="mx-auto max-w-2xl text-center">
          <h2 v-split class="h-section">From concept sketch to ex-factory date</h2>
          <p v-reveal class="mt-5">Every calendar is built backward from the ex-factory date, so each stage has an owner and a deadline.</p>
        </div>
        <ol v-reveal class="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          <span class="absolute left-[8%] right-[8%] top-8 hidden h-[2px] bg-[repeating-linear-gradient(90deg,var(--color-brand)_0_10px,transparent_10px_18px)] opacity-30 lg:block" aria-hidden="true" />
          <span v-grow="0.3" class="absolute left-[8%] right-[8%] top-[31px] hidden h-[3px] rounded-full bg-gradient-to-r from-brand via-sky to-leaf [transition-duration:2.4s] lg:block" aria-hidden="true" />
          <li v-for="(p, i) in process" :key="p.title" data-stagger class="group relative text-center">
            <span class="relative mx-auto grid h-16 w-16 place-items-center rounded-full border-[3px] bg-white font-head text-[22px] font-extrabold shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:text-white" :class="i === process.length - 1 ? 'border-leaf text-leaf group-hover:bg-leaf' : 'border-brand text-brand group-hover:bg-brand'">
              {{ String(i + 1).padStart(2, '0') }}
            </span>
            <h3 class="mt-5 text-[19px]">{{ p.title }}</h3>
            <p class="mt-2 text-[14.5px] leading-relaxed">{{ p.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ===== Sourcing & lead times ===== -->
    <section class="relative isolate overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div class="absolute inset-0 -z-10">
        <Pic name="port-containers" alt="" class="opacity-15" />
        <div class="absolute inset-0 bg-gradient-to-br from-navy via-navy/95 to-ink" />
      </div>
      <div class="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 v-split class="h-section text-white">Local mills when speed matters, regional imports when the fabric demands it</h2>
          <p v-reveal class="mt-6 text-[17px] text-white/75">{{ sourcing.intro.split('. ')[0] }}.</p>
          <div v-reveal class="mt-8 grid gap-4 sm:grid-cols-2">
            <div v-for="o in sourcing.origins" :key="o.region" data-stagger class="rounded-xl border border-white/10 bg-white/5 p-5">
              <div class="flex gap-1.5">
                <img v-for="f in o.flags" :key="f" :src="`/flags/${f}.png`" :alt="f.toUpperCase()" width="30" height="20" class="h-5 w-[30px] rounded-[3px] object-cover">
              </div>
              <p class="mt-3 font-head text-[18px] font-bold">{{ o.region }}</p>
              <p class="text-[14px] text-lime">{{ o.label }}</p>
            </div>
          </div>
          <NuxtLink v-reveal to="/sourcing" class="btn-green mt-9">Sourcing &amp; supply chain <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
        <div v-reveal class="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-9">
          <div class="mb-8 flex items-center justify-between">
            <h3 class="text-[22px] text-white">Material lead times into Bangladesh</h3>
            <AppIcon name="ship" :size="28" class="text-sky" />
          </div>
          <LeadTimeChart dark />
        </div>
      </div>
    </section>

    <!-- ===== People, Planet, Product ===== -->
    <section class="py-20 lg:py-28">
      <div class="wrap">
        <div class="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div class="max-w-2xl">
            <h2 v-split class="h-section">Three service pillars: design, operations and sustainability</h2>
          </div>
          <NuxtLink v-reveal to="/about" class="link-arrow">How we work <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
        <div v-reveal class="grid gap-6 md:grid-cols-3">
          <article v-for="p in servicePillars" :key="p.title" data-stagger class="group overflow-hidden rounded-xl border border-line bg-white transition duration-300 hover:shadow-xl">
            <div class="relative aspect-[16/10] overflow-hidden">
              <Pic :name="p.image" :alt="p.title" sizes="(min-width:768px) 33vw, 100vw" class="transition duration-700 group-hover:scale-105" />
              <span class="absolute left-5 top-5 rounded-md bg-white px-3 py-1 font-head text-[15px] font-bold text-brand">{{ p.no }}</span>
            </div>
            <div class="p-7">
              <h3 class="text-[24px]">{{ p.title }}</h3>
              <p class="mt-3 text-[15.5px]">{{ p.text }}</p>
              <ul class="mt-5 space-y-2.5 border-t border-line pt-5">
                <li v-for="pt in p.points" :key="pt.title" class="flex items-start gap-2.5 text-[14.5px]">
                  <AppIcon name="check" :size="16" class="mt-[3px] shrink-0 text-leaf" /><span><span class="font-semibold text-ink">{{ pt.title }}.</span> {{ pt.text }}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <StandardsStrip />

    <!-- ===== Quote ===== -->
    <section id="quote" class="relative isolate overflow-hidden py-20 lg:py-28">
      <div class="absolute inset-0 -z-10">
        <Pic name="fabric-rolls" alt="" class="opacity-[0.12]" />
        <div class="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-mist" />
      </div>
      <div class="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 v-split class="h-section">Tell us what you need to make</h2>
          <p v-reveal class="mt-5 text-[17px]">Share a tech pack, a reference sample or just a target price. We will come back with fabric options, a costing and a sampling plan.</p>
          <ol v-reveal class="mt-9 space-y-6">
            <li v-for="(s, i) in ['Send your tech pack and target price', 'Receive fabric options and costing', 'Approve the sealed sample and ex-factory date']" :key="s" data-stagger class="flex items-center gap-4">
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand font-head text-[17px] font-bold text-white">{{ i + 1 }}</span>
              <span class="font-head text-[19px] font-semibold text-ink">{{ s }}</span>
            </li>
          </ol>
          <div v-reveal class="mt-10 grid max-w-md gap-3">
            <a :href="`mailto:${company.email}`" class="card flex items-center gap-3 p-4 transition hover:border-brand">
              <AppIcon name="mail" class="text-brand" /><span class="truncate text-[15px] font-medium text-ink">{{ company.email }}</span>
            </a>
            <a :href="company.whatsapp" target="_blank" rel="noopener" class="card flex items-center gap-3 p-4 transition hover:border-[#25d366]">
              <AppIcon name="whatsapp" class="text-[#25d366]" /><span class="text-[15px] font-medium text-ink">WhatsApp us</span>
            </a>
          </div>
        </div>
        <div v-reveal class="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(7,27,61,.3)] sm:p-9">
          <h3 class="mb-1 text-[26px]">Request a quote</h3>
          <p class="mb-7 text-[15px]">Fields marked * are required.</p>
          <QuoteForm />
        </div>
      </div>
    </section>
  </div>
</template>
