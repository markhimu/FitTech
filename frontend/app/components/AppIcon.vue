<script setup lang="ts">
// 24px line icons drawn for this site, 1.7 stroke.
defineProps<{ name: string; size?: number }>()

const paths: Record<string, string> = {
  arrow: 'M4 12h15M13 6l6 6-6 6',
  'arrow-up': 'M12 20V5M6 11l6-6 6 6',
  chevron: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M3 6h18M3 12h18M3 18h12',
  phone: 'M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 005.3 5.3l1.4-2.2L19 14.5V18a2 2 0 01-2 2A14 14 0 013 6a2 2 0 012-2z',
  mail: 'M3.5 6h17v12h-17zM3.5 6.5l8.5 6.5 8.5-6.5',
  pin: 'M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0113 0C18.5 14.8 12 21 12 21zM12 12.3a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3.5 2',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  whatsapp: 'M4 20l1.3-4A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1a4.5 4.5 0 01-2.4-2.4l1-1-1-2z',
  eye: 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  ruler: 'M3 16.5L16.5 3l4.5 4.5L7.5 21zM7 12.5l2 2M10 9.5l2 2M13 6.5l2 2',
  shield: 'M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  bolt: 'M13 2.5L4.5 13.5H12L11 21.5l8.5-11H12z',
  leaf: 'M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c3-4 6-7 10-9',
  sun: 'M12 16.5a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
  drop: 'M12 3s6.5 7 6.5 11.5a6.5 6.5 0 01-13 0C5.5 10 12 3 12 3z',
  flask: 'M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 006 21h12a1.7 1.7 0 001.5-2.5L14 9V3M7.5 15h9',
  upload: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  ship: 'M3 17l2 4h14l2-4-9-3zM6 14V8h12v6M9 8V5h6v3',
  needle: 'M4 20L18 6M15.5 4.5a2.1 2.1 0 013 3M14 9c3 0 5 2 5 5',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  users: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2.5 20.5c.7-3.4 3.3-5.5 6.5-5.5s5.8 2.1 6.5 5.5M16 3.5a4 4 0 010 7.5M18.5 15.3c1.5.8 2.6 2.6 3 5.2',
  linkedin: 'M4 9h3.5v11H4zM5.75 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.6c.5-.9 1.8-1.9 3.7-1.9 3.5 0 4 2.2 4 5V20h-3.5v-5c0-1.3 0-3-1.8-3s-2.2 1.4-2.2 2.9V20H10z',
  facebook: 'M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.5h-2.6C11.7 2.5 10.5 4.2 10.5 6.6v1.9H8v3h2.5v10h3.5v-10h2.6l.4-3z',
}
const filled = new Set(['linkedin', 'facebook'])
</script>

<template>
  <svg
    :width="size ?? 20" :height="size ?? 20" viewBox="0 0 24 24"
    :fill="filled.has(name) ? 'currentColor' : 'none'"
    :stroke="filled.has(name) ? 'none' : 'currentColor'"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
