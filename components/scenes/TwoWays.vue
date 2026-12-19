<script setup lang="ts">
import { ref } from 'vue';

const sectionRef = ref<HTMLElement | null>(null);

const quickItems = [
  'Quick-cook rice',
  'Pre-mixed masala',
  'Pressure-cooked in minutes',
];

const dindigulItems = [
  'Aged seeraga samba rice',
  'Hand-ground whole spices',
  'Slow dum-cooked in sealed pots',
];

useGsapContext(({ gsap, isReduced }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('[data-part="branch-1"]', {
    strokeDashoffset: 260,
    ease: 'none',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 75%',
      end: 'center 50%',
      scrub: true,
    },
  });

  gsap.from('[data-part="branch-2"]', {
    strokeDashoffset: 260,
    ease: 'none',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 75%',
      end: 'center 50%',
      scrub: true,
    },
  });

  gsap.from('.fit-tick-path', {
    strokeDashoffset: 24,
    duration: 0.45,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.fit-list-wrap',
      start: 'top 80%',
      once: true,
    },
  });
});
</script>

<template>
  <section
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="two-ways-heading"
    class="py-16 lg:py-24 bg-white focus:outline-none"
  >
    <div class="max-w-5xl mx-auto px-4 md:px-8">
      <h2 id="two-ways-heading" class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal text-center mb-10">
        Two ways to <span class="gradient-phrase">cook biryani.</span>
      </h2>

      <!-- Inline Line-Art SVG: Paths Diagram -->
      <div class="mb-12 flex justify-center" aria-hidden="true">
        <svg class="w-full max-w-2xl h-auto" viewBox="0 0 600 200" fill="none" focusable="false">
          <circle cx="60" cy="100" r="8" fill="#7B1E1E" />
          <text x="60" y="130" text-anchor="middle" fill="#4A0F0F" font-family="Poppins, sans-serif" font-size="11" font-weight="600">A hungry table</text>

          <!-- Branch 1: The shortcut -->
          <path data-part="branch-1" d="M68 100 C180 100, 220 45, 380 45" stroke="#4A0F0F" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="260" stroke-dashoffset="0" />
          <rect x="385" y="25" width="170" height="40" rx="10" fill="#FFF8EC" stroke="#4A0F0F" stroke-opacity="0.4" stroke-width="1.5" />
          <text x="470" y="50" text-anchor="middle" fill="#2B2B2B" font-family="Poppins, sans-serif" font-size="12">Everyday biryani</text>

          <!-- Branch 2: The Dindigul way -->
          <path data-part="branch-2" d="M68 100 C180 100, 220 155, 380 155" stroke="#D4A537" stroke-width="2" stroke-dasharray="260" stroke-dashoffset="0" />
          <rect x="385" y="135" width="170" height="40" rx="10" fill="#7B1E1E" stroke="#D4A537" stroke-width="2" />
          <text x="470" y="160" text-anchor="middle" fill="#FFF8EC" font-family="Playfair Display, serif" font-size="13" font-weight="700">Thalapakatti biryani</text>
        </svg>
      </div>

      <!-- Fit List -->
      <div class="fit-list-wrap grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="rounded-2xl bg-cream/60 border border-charcoal/10 p-6 md:p-8">
          <h3 class="font-heading text-xl font-semibold text-charcoal mb-4">When a quick meal is enough</h3>
          <ul class="space-y-3">
            <li v-for="item in quickItems" :key="item" class="flex items-center space-x-3 text-sm md:text-base text-charcoal/75">
              <svg class="w-5 h-5 text-charcoal/45 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false">
                <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl bg-cream border border-gold/40 p-6 md:p-8 shadow-sm">
          <h3 class="font-heading text-xl font-semibold text-maroon mb-4">When you want real Dindigul biryani</h3>
          <ul class="space-y-3">
            <li v-for="item in dindigulItems" :key="item" class="flex items-center space-x-3 text-sm md:text-base text-charcoal">
              <svg class="w-5 h-5 text-maroon flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true" focusable="false">
                <path class="fit-tick-path" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="24" stroke-dashoffset="0" d="M5 13l4 4L19 7" />
              </svg>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
