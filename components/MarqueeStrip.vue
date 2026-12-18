<script setup lang="ts">
const items = [
  'Seeraga Samba Biryani',
  'Since 1957',
  'Dindigul Tradition',
  'Hand-Ground Masala',
  'Chicken Dum Biryani',
  'Mutton Biryani',
  'Since 1957',
];
</script>

<template>
  <div
    class="marquee-wrap bg-maroon text-cream py-3.5 overflow-hidden border-y border-gold/30 select-none"
    aria-hidden="true"
  >
    <div class="marquee-track">
      <div v-for="copy in 2" :key="copy" class="flex items-center space-x-8 pr-8">
        <span
          v-for="(item, idx) in items"
          :key="`${copy}-${idx}`"
          class="flex items-center space-x-8 whitespace-nowrap font-heading text-sm md:text-base tracking-wider uppercase"
        >
          <span>{{ item }}</span>
          <span class="w-1.5 h-1.5 rounded-full bg-gold"></span>
        </span>
      </div>
    </div>
  </div>
</template>
