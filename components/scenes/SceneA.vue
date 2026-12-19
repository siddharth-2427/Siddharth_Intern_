<script setup lang="ts">
import { ref } from 'vue';

const sectionRef = ref<HTMLElement | null>(null);

const stations = [
  'The rice · Seeraga samba?',
  'The masala · Hand-ground?',
  'The pot · Dum?',
];

useScene(sectionRef, (tl) => {
  tl.from('.scene-a-line', { yPercent: 115, opacity: 0, duration: 0.6, stagger: 0.15 })
    .from('[data-part="counter"]', { scaleX: 0, opacity: 0, duration: 0.5 }, '-=0.2')
    .from('[data-part="rice-bowl"]', { y: 20, opacity: 0, duration: 0.5 })
    .from('[data-part="mortar"]', { y: 20, opacity: 0, duration: 0.5 }, '-=0.2')
    .from('[data-part="dum-pot"]', { y: 20, opacity: 0, duration: 0.5 }, '-=0.2')
    .from('[data-part="arc"]', { strokeDashoffset: 120, duration: 0.6 })
    .from('[data-part="question"]', { scale: 0, opacity: 0, duration: 0.4 }, '-=0.2')
    .from('.scene-a-chip', { y: 16, opacity: 0, duration: 0.4, stagger: 0.2 })
    .to('.scene-a-content', { opacity: 0, duration: 0.5 }, '+=0.3');
});
</script>

<template>
  <section
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="scene-a-heading"
    class="bg-cream py-16 lg:py-24 lg:min-h-screen flex items-center focus:outline-none"
  >
    <div class="scene-a-content max-w-5xl mx-auto px-4 md:px-8 w-full text-center">
      <h2 id="scene-a-heading" class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
        <span class="block overflow-hidden">
          <span class="scene-a-line inline-block">Great biryani needs three things.</span>
        </span>
        <span class="block overflow-hidden mt-1">
          <span class="scene-a-line inline-block gradient-phrase">Who brings them together?</span>
        </span>
      </h2>

      <!-- Inline Line-Art SVG: Kitchen Counter with 3 Stations -->
      <div class="my-10 flex justify-center" aria-hidden="true">
        <svg class="w-full max-w-2xl h-auto" viewBox="0 0 600 220" fill="none" focusable="false">
          <!-- Counter -->
          <line data-part="counter" x1="40" y1="180" x2="560" y2="180" stroke="#4A0F0F" stroke-width="1.5" stroke-linecap="round" />

          <!-- Station 1: Seeraga Samba Rice Bowl -->
          <g data-part="rice-bowl">
            <path d="M85 140h90c0 24-20 40-45 40s-45-16-45-40Z" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" />
            <path d="M95 140c8-16 62-16 70 0" fill="#D4A537" fill-opacity="0.25" stroke="#4A0F0F" stroke-width="1.5" />
            <circle cx="120" cy="133" r="1.5" fill="#7B1E1E" />
            <circle cx="135" cy="130" r="1.5" fill="#7B1E1E" />
            <circle cx="148" cy="134" r="1.5" fill="#7B1E1E" />
          </g>

          <!-- Station 2: Mortar & Pestle -->
          <g data-part="mortar">
            <path d="M265 135h70l-10 45h-50l-10-45Z" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" stroke-linejoin="round" />
            <path d="M315 110l-18 25" stroke="#7B1E1E" stroke-width="3" stroke-linecap="round" />
            <circle cx="290" cy="148" r="2.5" fill="#D4A537" />
            <circle cx="304" cy="152" r="2" fill="#7B1E1E" />
          </g>

          <!-- Station 3: Sealed Dum Pot -->
          <g data-part="dum-pot">
            <path d="M425 130h90v18c0 18-16 32-45 32s-45-14-45-32v-18Z" fill="#7B1E1E" fill-opacity="0.12" stroke="#4A0F0F" stroke-width="1.5" />
            <path d="M420 130h100" stroke="#4A0F0F" stroke-width="1.5" stroke-linecap="round" />
            <path d="M435 130c8-14 62-14 70 0" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" />
            <circle cx="470" cy="116" r="4" fill="#D4A537" stroke="#4A0F0F" stroke-width="1.5" />
          </g>

          <!-- Dotted Arc & Question Bubble -->
          <path
            data-part="arc"
            d="M470 105 C470 65, 515 55, 520 45"
            stroke="#D4A537"
            stroke-width="1.5"
            stroke-dasharray="4 4"
            stroke-dashoffset="0"
            fill="none"
          />
          <g data-part="question">
            <circle cx="525" cy="36" r="16" fill="#FFF8EC" stroke="#7B1E1E" stroke-width="1.5" />
            <text x="525" y="42" text-anchor="middle" fill="#7B1E1E" font-family="Playfair Display, serif" font-size="18" font-weight="700">?</text>
          </g>
        </svg>
      </div>

      <!-- Label Chips (real DOM list for screen readers) -->
      <ul class="flex flex-wrap justify-center gap-3 md:gap-4">
        <li
          v-for="label in stations"
          :key="label"
          class="scene-a-chip px-4 py-2 rounded-full bg-white border border-gold/40 text-sm md:text-base font-medium text-charcoal shadow-sm"
        >
          {{ label }}
        </li>
      </ul>
    </div>
  </section>
</template>
