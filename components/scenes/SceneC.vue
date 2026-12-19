<script setup lang="ts">
import { ref } from 'vue';

const sectionRef = ref<HTMLElement | null>(null);

const layers = [
  'Layered seeraga samba rice',
  'Hand-ground masala',
  'Slow dum seal',
];

useScene(sectionRef, (tl) => {
  tl.from('.scene-c-line', { yPercent: 115, opacity: 0, duration: 0.6, stagger: 0.15 })
    .from('[data-part="pot-top"]', { scale: 0.85, opacity: 0, duration: 0.6 })
    .from('[data-part="leader-1"]', { strokeDashoffset: 120, duration: 0.45 })
    .from('[data-part="label-1"]', { opacity: 0, x: -12, duration: 0.35 }, '-=0.2')
    .from('[data-part="leader-2"]', { strokeDashoffset: 120, duration: 0.45 })
    .from('[data-part="label-2"]', { opacity: 0, x: 12, duration: 0.35 }, '-=0.2')
    .from('[data-part="leader-3"]', { strokeDashoffset: 120, duration: 0.45 })
    .from('[data-part="label-3"]', { opacity: 0, y: 12, duration: 0.35 }, '-=0.2')
    .to('[data-part="pot-lid"]', { y: -18, opacity: 0.45, duration: 0.6 })
    .from('[data-part="steam"]', { opacity: 0, y: 10, duration: 0.5 }, '-=0.3')
    .to('.scene-c-content', { opacity: 0, duration: 0.5 }, '+=0.3');
});
</script>

<template>
  <section
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="scene-c-heading"
    class="bg-cream py-16 lg:py-24 lg:min-h-screen flex items-center focus:outline-none"
  >
    <div class="scene-c-content max-w-5xl mx-auto px-4 md:px-8 w-full text-center">
      <h2 id="scene-c-heading" class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
        <span class="block overflow-hidden">
          <span class="scene-c-line inline-block">Look inside <span class="gradient-phrase">the pot.</span></span>
        </span>
      </h2>

      <!-- Inline Line-Art SVG: Top-Down Pot & Leader Lines -->
      <div class="my-10 flex justify-center" aria-hidden="true">
        <svg class="w-full max-w-2xl h-auto" viewBox="0 0 600 260" fill="none" focusable="false">
          <g data-part="pot-top">
            <!-- Pot Rim -->
            <circle cx="300" cy="135" r="72" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" />
            <circle cx="300" cy="135" r="58" fill="#D4A537" fill-opacity="0.18" stroke="#7B1E1E" stroke-width="1.5" />
            <!-- Lid -->
            <circle data-part="pot-lid" cx="300" cy="135" r="46" fill="#7B1E1E" fill-opacity="0.14" stroke="#4A0F0F" stroke-width="1.5" />
            <circle cx="300" cy="135" r="8" fill="#D4A537" stroke="#4A0F0F" stroke-width="1.5" />
          </g>

          <!-- Steam -->
          <g data-part="steam" stroke="#D4A537" stroke-width="1.5" stroke-linecap="round">
            <path d="M285 80c0-10 8-12 8-22" />
            <path d="M300 75c0-10 8-12 8-22" />
            <path d="M315 80c0-10 8-12 8-22" />
          </g>

          <!-- Leader 1 -->
          <path data-part="leader-1" d="M235 105 L145 65 L80 65" stroke="#4A0F0F" stroke-width="1.5" stroke-dasharray="120" stroke-dashoffset="0" />
          <text data-part="label-1" x="75" y="55" text-anchor="start" fill="#4A0F0F" font-family="Poppins, sans-serif" font-size="12" font-weight="500">Layered seeraga samba rice</text>

          <!-- Leader 2 -->
          <path data-part="leader-2" d="M365 105 L455 65 L520 65" stroke="#4A0F0F" stroke-width="1.5" stroke-dasharray="120" stroke-dashoffset="0" />
          <text data-part="label-2" x="525" y="55" text-anchor="end" fill="#4A0F0F" font-family="Poppins, sans-serif" font-size="12" font-weight="500">Hand-ground masala</text>

          <!-- Leader 3 -->
          <path data-part="leader-3" d="M300 207 L300 232" stroke="#4A0F0F" stroke-width="1.5" stroke-dasharray="120" stroke-dashoffset="0" />
          <text data-part="label-3" x="300" y="250" text-anchor="middle" fill="#7B1E1E" font-family="Poppins, sans-serif" font-size="12" font-weight="600">Slow dum seal</text>
        </svg>
      </div>

      <ul class="flex flex-wrap justify-center gap-3 md:gap-4">
        <li
          v-for="item in layers"
          :key="item"
          class="px-4 py-2 rounded-full bg-white border border-gold/40 text-sm text-charcoal shadow-sm"
        >
          {{ item }}
        </li>
      </ul>
    </div>
  </section>
</template>
