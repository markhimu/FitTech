<script setup lang="ts">
import { company, categories } from '~/data/site'

// Static build: the form opens a prefilled email. Swap submit() for a POST to the
// Laravel API (/api/inquiries) once the backend exists.
const f = reactive({ name: '', company: '', country: '', email: '', phone: '', category: '', quantity: '', fob: '', message: '' })
const fileName = ref('')

// /contact?product=Denim preselects the category. On the static build the query only
// arrives after hydration, so watch it rather than reading it once.
const route = useRoute()
watch(() => route.query.product, (p) => {
  if (typeof p === 'string' && categories.some((c) => c.title === p)) f.category = p
}, { immediate: true })
const sent = ref(false)

function submit() {
  const body = [
    `Name: ${f.name}`, `Company: ${f.company}`, `Country: ${f.country}`, `Email: ${f.email}`, `Phone: ${f.phone}`,
    `Product category: ${f.category}`, `Order quantity: ${f.quantity}`, `Target FOB: ${f.fob}`,
    fileName.value ? `Tech pack: ${fileName.value} (attaching to this email)` : '',
    '', f.message,
  ].filter((l) => l !== '').join('\n')
  window.location.href = mailto(company.email, `RFQ — ${f.category || 'Apparel sourcing'} — ${f.company || f.name}`, body)
  sent.value = true
}
</script>

<template>
  <form class="grid gap-4 sm:grid-cols-2" @submit.prevent="submit">
    <div><label class="label" for="q-name">Your name *</label><input id="q-name" v-model="f.name" required class="field" placeholder="Full name"></div>
    <div><label class="label" for="q-company">Brand / company *</label><input id="q-company" v-model="f.company" required class="field" placeholder="Company name"></div>
    <div><label class="label" for="q-email">Work email *</label><input id="q-email" v-model="f.email" type="email" required class="field" placeholder="you@brand.com"></div>
    <div><label class="label" for="q-country">Country</label><input id="q-country" v-model="f.country" class="field" placeholder="e.g. Germany"></div>
    <div>
      <label class="label" for="q-cat">Product category</label>
      <select id="q-cat" v-model="f.category" class="field">
        <option value="">Select a category</option>
        <option v-for="c in categories" :key="c.slug">{{ c.title }}</option>
        <option>Mixed / not sure yet</option>
      </select>
    </div>
    <div><label class="label" for="q-qty">Order quantity</label><input id="q-qty" v-model="f.quantity" class="field" placeholder="e.g. 5,000 pcs / style"></div>
    <div><label class="label" for="q-phone">Phone / WhatsApp</label><input id="q-phone" v-model="f.phone" class="field" placeholder="+49 …"></div>
    <div><label class="label" for="q-fob">Target FOB price</label><input id="q-fob" v-model="f.fob" class="field" placeholder="e.g. USD 4.20"></div>
    <div class="sm:col-span-2"><label class="label" for="q-msg">Project details</label><textarea id="q-msg" v-model="f.message" rows="4" class="field" placeholder="Fabric, GSM, washes, delivery window, certifications needed…" /></div>
    <label class="flex cursor-pointer items-center gap-3 rounded-md border-2 border-dashed border-line bg-mist px-4 py-4 text-[14px] transition hover:border-brand sm:col-span-2">
      <span class="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-white text-brand"><AppIcon name="upload" /></span>
      <span><span class="font-medium text-ink">{{ fileName || 'Attach tech pack (optional)' }}</span><br><span class="text-[13px]">PDF, XLSX, AI or images</span></span>
      <input type="file" class="sr-only" @change="fileName = ($event.target as HTMLInputElement).files?.[0]?.name ?? ''">
    </label>
    <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
      <button type="submit" class="btn-green">Send Inquiry <AppIcon name="arrow" :size="18" /></button>
      <p class="text-[13.5px]">{{ sent ? 'Your email app should now be open with the inquiry filled in.' : 'Your inquiry goes straight to our merchandising team.' }}</p>
    </div>
  </form>
</template>
