<script setup>
defineProps({ name: { type: String, default: 'code' }, size: { type: [Number, String], default: 20 } })
const paths = {
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18',
  mail: 'M3 5h18v14H3z M3 5l9 8 9-8',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  plus: 'M12 5v14M5 12h14', close: 'm6 6 12 12M6 18 18 6', chevron: 'm6 9 6 6 6-6', up: 'm6 14 6-6 6 6',
  server: 'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6',
  database: 'M20 6c0 2-3.6 4-8 4S4 8 4 6s3.6-4 8-4 8 2 8 4ZM4 6v12c0 2 3.6 4 8 4s8-2 8-4V6M4 12c0 2 3.6 4 8 4s8-2 8-4',
  cloud: 'M6 18a5 5 0 0 1-1-9.9A7 7 0 0 1 18 7a5.5 5.5 0 0 1 0 11H6Z',
  layers: 'm12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  spark: 'm12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z',
  shield: 'm12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6',
  check: 'm5 12 4 4L19 6', copy: 'M9 9h12v12H9zM15 9V3H3v12h6',
  phone: 'm5 3 4 5-3 3c2 4 3 5 7 7l3-3 5 4c-2 5-5 4-9 2C6 18 2 12 2 7c0-2 1-3 3-4Z',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
  github: 'M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 7-1.6 7-7.3A5.7 5.7 0 0 0 19.4 4 5.3 5.3 0 0 0 19.3.1S18-.3 15 1.6a13.4 13.4 0 0 0-7 0C5-.3 3.7.1 3.7.1A5.3 5.3 0 0 0 3.6 4 5.7 5.7 0 0 0 2 8c0 5.7 3.7 6.9 7 7.3A3.5 3.5 0 0 0 8 18v4',
  pause: 'M8 5v14M16 5v14', play: 'm8 4 12 8-12 8V4Z',
}
</script>
<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name] || paths.code" /></svg>
</template>
