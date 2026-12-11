<script setup lang="ts">
import { company } from '~/data/site'

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: company.name,
      slogan: company.tagline,
      description: 'Knitwear sourcing, design and manufacturing in Dhaka, Bangladesh.',
      url: `https://${company.web}`,
      logo: '/images/logo-full.png',
      email: company.email,
      telephone: '+8801323001133',
      contactPoint: { '@type': 'ContactPoint', name: company.contactPerson, email: company.email, telephone: '+8801323001133', contactType: 'sales' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Millionaires House, House 06 (2nd Floor), Road 12/B, Sector 10, Uttara Model Town',
        addressLocality: 'Dhaka',
        postalCode: '1230',
        addressCountry: 'BD',
      },
      areaServed: 'Worldwide',
    }),
  }],
})
</script>

<template>
  <div>
    <SiteHeader />
    <main>
      <NuxtPage />
    </main>
    <SiteFooter />
    <FloatingActions />
  </div>
</template>
