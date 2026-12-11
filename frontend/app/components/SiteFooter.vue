<script setup lang="ts">
import { company, categories, hubs } from '~/data/site'
const year = new Date().getFullYear()
const links = [
  { label: 'About Us', to: '/about' },
  { label: 'Design & Development', to: '/product-development' },
  { label: 'Sourcing & Supply Chain', to: '/sourcing' },
  { label: 'Sustainability & Compliance', to: '/sustainability' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Request a Quote', to: '/contact#quote' },
]
</script>

<template>
  <footer class="relative overflow-hidden bg-ink text-[15px] text-white/70">
    <div class="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] opacity-[0.06]">
      <img src="/images/logo-mark.png" alt="" class="h-full w-full object-contain grayscale invert">
    </div>
    <div class="wrap relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
      <div>
        <BrandLogo light />
        <p class="mt-6 max-w-sm leading-relaxed">
          A Bangladesh-based knitwear partner: sourcing, design and manufacturing for global buyers, from concept to market-ready product.
        </p>
        <div class="mt-6 flex flex-wrap gap-2">
          <span v-for="h in hubs" :key="h" class="rounded-full border border-white/15 px-3 py-1 text-[12.5px]">{{ h }}</span>
        </div>
      </div>
      <div>
        <h3 class="mb-5 text-[19px] text-white">Company</h3>
        <ul class="space-y-2.5">
          <li v-for="l in links" :key="l.to"><NuxtLink :to="l.to" class="transition hover:text-lime">{{ l.label }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="mb-5 text-[19px] text-white">Products</h3>
        <ul class="space-y-2.5">
          <li v-for="c in categories" :key="c.slug"><NuxtLink :to="`/products#${c.slug}`" class="transition hover:text-lime">{{ c.title }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="mb-5 text-[19px] text-white">Get in touch</h3>
        <ul class="space-y-4">
          <li class="flex gap-3"><AppIcon name="users" class="mt-0.5 shrink-0 text-lime" /><span><span class="block text-white">{{ company.contactPerson }}</span><span class="text-[13.5px]">Contact person</span></span></li>
          <li class="flex gap-3"><AppIcon name="pin" class="mt-0.5 shrink-0 text-lime" /><span><span v-for="l in company.address" :key="l" class="block">{{ l }}</span></span></li>
          <li class="flex gap-3"><AppIcon name="mail" class="mt-0.5 shrink-0 text-lime" /><a :href="`mailto:${company.email}`" class="hover:text-white">{{ company.email }}</a></li>
          <li class="flex gap-3"><AppIcon name="phone" class="mt-0.5 shrink-0 text-lime" /><a :href="company.phoneHref" class="hover:text-white">{{ company.phone }}</a></li>
          <li class="flex gap-3"><AppIcon name="whatsapp" class="mt-0.5 shrink-0 text-lime" /><a :href="company.whatsapp" target="_blank" rel="noopener" class="hover:text-white">WhatsApp us</a></li>
        </ul>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="wrap flex flex-col gap-2 py-6 text-[13.5px] sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ company.name }}. All rights reserved.</p>
        <p>Made with <span class="text-[#e25555]" aria-label="love">❤</span> by <a href="https://creativetechpark.com" target="_blank" rel="noopener" class="font-medium text-white transition hover:text-lime">Creative Tech Park</a></p>
      </div>
    </div>
  </footer>
</template>
