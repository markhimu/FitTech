<script setup lang="ts">
import { company, nav, categories } from '~/data/site'

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)
const openSub = ref<string | null>(null)

const onScroll = () => { scrolled.value = window.scrollY > 40 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => { open.value = false; openSub.value = null })
watch(open, (v) => { if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : '' })

const isActive = (to: string, children?: { to: string }[]) =>
  route.path === to || (to !== '/' && route.path.startsWith(to)) || !!children?.some((c) => route.path === c.to)
</script>

<template>
  <header class="sticky top-0 z-50">
    <!-- top bar -->
    <div class="hidden bg-navy text-[13px] text-white/80 md:block">
      <div class="wrap flex h-10 items-center justify-between">
        <div class="flex items-center gap-6">
          <a :href="`mailto:${company.email}`" class="flex items-center gap-2 transition hover:text-white">
            <AppIcon name="mail" :size="15" class="text-lime" /> {{ company.email }}
          </a>
          <a :href="company.phoneHref" class="flex items-center gap-2 transition hover:text-white">
            <AppIcon name="phone" :size="15" class="text-lime" /> {{ company.phone }}
          </a>
          <a :href="company.whatsapp" target="_blank" rel="noopener" class="hidden items-center gap-2 transition hover:text-white lg:flex">
            <AppIcon name="whatsapp" :size="15" class="text-lime" /> WhatsApp
          </a>
        </div>
        <NuxtLink to="/contact" class="flex items-center gap-2 transition hover:text-white">
          <AppIcon name="pin" :size="15" class="text-lime" /> Sector 10, Uttara, Dhaka 1230
        </NuxtLink>
      </div>
    </div>

    <!-- main bar -->
    <div class="relative border-b bg-white/95 backdrop-blur transition-shadow duration-300" :class="scrolled ? 'border-transparent shadow-[0_6px_24px_-12px_rgba(7,27,61,.25)]' : 'border-line'">
      <div class="wrap flex items-center justify-between transition-all duration-300" :class="scrolled ? 'h-[68px]' : 'h-[82px]'">
        <BrandLogo />

        <nav class="hidden items-center lg:flex" aria-label="Main">
          <div v-for="item in nav" :key="item.label" class="group" :class="!item.mega && 'relative'">
            <NuxtLink
              :to="item.to"
              class="relative flex items-center gap-1 px-3.5 py-7 font-head text-[16.5px] font-semibold transition xl:px-4"
              :class="isActive(item.to, item.children) ? 'text-brand' : 'text-ink hover:text-brand'"
            >
              {{ item.label }}
              <AppIcon v-if="item.children || item.mega" name="chevron" :size="15" class="transition group-hover:rotate-180" />
              <span class="absolute inset-x-3.5 bottom-5 h-[3px] origin-left rounded-full bg-leaf transition-transform duration-300" :class="isActive(item.to, item.children) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'" />
            </NuxtLink>

            <!-- services dropdown -->
            <div v-if="item.children" class="invisible absolute left-0 top-full w-80 translate-y-2 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div class="overflow-hidden rounded-b-lg border-t-[3px] border-brand bg-white p-2 shadow-xl">
                <NuxtLink v-for="c in item.children" :key="c.to" :to="c.to" class="block rounded-md px-4 py-3 transition hover:bg-mist">
                  <span class="block font-head text-[16px] font-semibold text-ink">{{ c.label }}</span>
                  <span class="text-[13px] text-body">{{ c.text }}</span>
                </NuxtLink>
              </div>
            </div>

            <!-- products mega menu -->
            <div v-if="item.mega" class="invisible absolute inset-x-0 top-full translate-y-2 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div class="wrap">
                <div class="grid grid-cols-[1fr_280px] overflow-hidden rounded-b-xl border-t-[3px] border-brand bg-white shadow-2xl">
                  <div class="grid grid-cols-3 gap-3 p-5">
                    <NuxtLink v-for="c in categories" :key="c.slug" :to="`/products#${c.slug}`" class="group/c flex items-center gap-4 rounded-lg p-2.5 transition hover:bg-mist">
                      <span class="h-16 w-20 shrink-0 overflow-hidden rounded-md">
                        <Pic :name="c.image" :alt="c.alt" sizes="80px" class="transition duration-500 group-hover/c:scale-110" />
                      </span>
                      <span>
                        <span class="block font-head text-[16px] font-semibold leading-tight text-ink group-hover/c:text-brand">{{ c.title }}</span>
                        <span class="text-[12.5px] text-body">{{ c.items.slice(0, 2).join(', ') }}…</span>
                      </span>
                    </NuxtLink>
                  </div>
                  <div class="relative flex flex-col justify-end overflow-hidden p-6 text-white">
                    <Pic name="studio-wall" alt="" sizes="280px" class="absolute inset-0" />
                    <div class="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10" />
                    <div class="relative">
                      <p class="font-head text-[22px] font-bold leading-tight">Knitwear for men, women and kids</p>
                      <NuxtLink to="/products" class="mt-3 inline-flex items-center gap-2 font-head font-semibold text-lime">All products <AppIcon name="arrow" :size="16" /></NuxtLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div class="flex items-center gap-3">
          <NuxtLink to="/contact#quote" class="btn-green hidden !py-3 sm:inline-flex">Request a Quote</NuxtLink>
          <button class="grid h-11 w-11 place-items-center rounded-md bg-mist text-navy lg:hidden" aria-label="Open menu" @click="open = true">
            <AppIcon name="menu" :size="22" />
          </button>
        </div>
      </div>
    </div>

    <!-- mobile drawer -->
    <Transition enter-from-class="opacity-0" leave-to-class="opacity-0" enter-active-class="transition duration-300" leave-active-class="transition duration-200">
      <div v-if="open" class="fixed inset-0 z-50 bg-ink/50 lg:hidden" @click.self="open = false">
        <div class="ml-auto flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl">
          <div class="flex items-center justify-between border-b border-line px-5 py-4">
            <img src="/images/logo-mark.png" alt="Fit Tech Holdings Ltd." class="h-9 w-auto">
            <button class="grid h-10 w-10 place-items-center rounded-md bg-mist" aria-label="Close menu" @click="open = false"><AppIcon name="close" /></button>
          </div>
          <nav class="flex-1 overflow-y-auto px-5 py-3" aria-label="Mobile">
            <div v-for="item in nav" :key="item.label" class="border-b border-line">
              <div class="flex items-center justify-between">
                <NuxtLink :to="item.to" class="block py-3.5 font-head text-[18px] font-semibold" :class="isActive(item.to, item.children) ? 'text-brand' : 'text-ink'">{{ item.label }}</NuxtLink>
                <button v-if="item.children || item.mega" class="grid h-9 w-9 place-items-center" :aria-label="`Show ${item.label}`" @click="openSub = openSub === item.label ? null : item.label">
                  <AppIcon name="chevron" class="transition" :class="openSub === item.label && 'rotate-180'" />
                </button>
              </div>
              <div v-if="openSub === item.label" class="pb-3 pl-3">
                <NuxtLink v-for="c in item.children ?? categories.map((x) => ({ label: x.title, to: `/products#${x.slug}` }))" :key="c.label" :to="c.to" class="block py-1.5 text-[15px] text-body">{{ c.label }}</NuxtLink>
              </div>
            </div>
          </nav>
          <div class="space-y-3 border-t border-line p-5 text-[14px]">
            <a :href="`mailto:${company.email}`" class="flex items-center gap-2 text-ink"><AppIcon name="mail" :size="17" class="text-brand" /> {{ company.email }}</a>
            <a :href="company.phoneHref" class="flex items-center gap-2 text-ink"><AppIcon name="phone" :size="17" class="text-brand" /> {{ company.phone }}</a>
            <NuxtLink to="/contact#quote" class="btn-green w-full">Request a Quote</NuxtLink>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>
