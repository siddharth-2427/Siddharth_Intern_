<script setup lang="ts">
import { ref } from 'vue';

const sectionRef = ref<HTMLElement | null>(null);

const steps = [
  { key: 'RICE', label: 'Seeraga samba rice' },
  { key: 'MASALA', label: 'Hand-ground masala' },
  { key: 'DUM', label: 'Slow dum cooking' },
];

useScene(sectionRef, (tl) => {
  tl.from('.scene-b-line', { yPercent: 115, opacity: 0, duration: 0.6, stagger: 0.15 })
    .from('[data-part="bridge-path"]', { strokeDashoffset: 520, duration: 0.8 })
    .to('[data-part="pot-traveller"]', { x: 400, duration: 1.4, ease: 'none' }, '-=0.2')
    .to('[data-part="seg-rice"]', { fill: '#D4A537', duration: 0.2 }, '-=1.2')
    .to('[data-part="seg-masala"]', { fill: '#D4A537', duration: 0.2 }, '-=0.7')
    .to('[data-part="seg-dum"]', { fill: '#D4A537', duration: 0.2 }, '-=0.2')
    .from('.scene-b-sign', { y: 16, opacity: 0, duration: 0.5 })
    .to('.scene-b-content', { opacity: 0, duration: 0.5 }, '+=0.3');
});
</script>

<template>
  <section
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="scene-b-heading"
    class="bg-cream py-16 lg:py-24 lg:min-h-screen flex items-center focus:outline-none"
  >
    <div class="scene-b-content max-w-5xl mx-auto px-4 md:px-8 w-full text-center">
      <h2 id="scene-b-heading" class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight">
        <span class="block overflow-hidden">
          <span class="scene-b-line inline-block">We cook every pot with</span>
        </span>
        <span class="block overflow-hidden mt-1">
          <span class="scene-b-line inline-block gradient-phrase">one recipe, since 1957.</span>
        </span>
      </h2>

      <!-- Inline Line-Art SVG: Bridge Path -->
      <div class="my-10 flex justify-center" aria-hidden="true">
        <svg class="w-full max-w-2xl h-auto" viewBox="0 0 600 210" fill="none" focusable="false">
          <text x="60" y="165" text-anchor="middle" fill="#4A0F0F" font-family="Poppins, sans-serif" font-size="12" font-weight="600">Hungry table</text>
          <text x="540" y="165" text-anchor="middle" fill="#4A0F0F" font-family="Poppins, sans-serif" font-size="12" font-weight="600">Happy table</text>

          <!-- Curved Bridge Path -->
          <path
            data-part="bridge-path"
            d="M70 140 Q 300 40 530 140"
            stroke="#4A0F0F"
            stroke-width="2"
            stroke-dasharray="520"
            stroke-dashoffset="0"
            fill="none"
          />

          <!-- Segment Nodes -->
          <circle data-part="seg-rice" cx="175" cy="100" r="8" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" />
          <text x="175" y="124" text-anchor="middle" fill="#7B1E1E" font-family="Poppins, sans-serif" font-size="11" font-weight="600">RICE</text>

          <circle data-part="seg-masala" cx="300" cy="86" r="8" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" />
          <text x="300" y="110" text-anchor="middle" fill="#7B1E1E" font-family="Poppins, sans-serif" font-size="11" font-weight="600">MASALA</text>

          <circle data-part="seg-dum" cx="425" cy="100" r="8" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" />
          <text x="425" y="124" text-anchor="middle" fill="#7B1E1E" font-family="Poppins, sans-serif" font-size="11" font-weight="600">DUM</text>

          <!-- Travelling Steaming Pot -->
          <g data-part="pot-traveller" transform="translate(80, 56)">
            <path d="M0 16h34v8c0 8-7 14-17 14S0 32 0 24v-8Z" fill="#7B1E1E" stroke="#4A0F0F" stroke-width="1.5" />
            <path d="M3 16c4-7 24-7 28 0" fill="#FFF8EC" stroke="#4A0F0F" stroke-width="1.5" />
            <path d="M12 6c0-3 3-4 3-6M22 6c0-3 3-4 3-6" stroke="#D4A537" stroke-width="1.5" stroke-linecap="round" />
          </g>
        </svg>
      </div>

      <!-- Signboard & Accessible List -->
      <p class="scene-b-sign inline-block px-5 py-2.5 rounded-xl bg-white border border-gold/40 font-heading italic text-base md:text-lg text-maroon shadow-sm">
        Thalapakatti, from our kitchen to your table
      </p>

      <ul class="sr-only">
        <li v-for="step in steps" :key="step.key">{{ step.key }}: {{ step.label }}</li>
      </ul>
    </div>
  </section>
</template>
