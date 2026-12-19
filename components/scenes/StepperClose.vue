<script setup lang="ts">
import { ref } from 'vue';

const steps = ['Rice', 'Masala', 'Layer', 'Dum', 'Serve'];
const closingWords = "Bring your appetite. We'll handle the rest.".split(' ');

const sectionRef = ref<HTMLElement | null>(null);
const activeStep = ref(0);

useGsapContext(({ gsap, ScrollTrigger, isReduced }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('.stepper-progress', {
    scaleX: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.stepper-bar',
      start: 'top 80%',
      end: 'bottom 50%',
      scrub: true,
      onUpdate: (self) => {
        activeStep.value = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
      },
    },
  });

  gsap.fromTo(
    '.close-word',
    { opacity: 0.25 },
    {
      opacity: 1,
      stagger: 0.12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.close-statement',
        start: 'top 85%',
        end: 'bottom 60%',
        scrub: true,
      },
    }
  );
});
</script>

<template>
  <section
    ref="sectionRef"
    tabindex="-1"
    aria-label="From kitchen to table"
    class="py-16 lg:py-24 bg-white focus:outline-none"
  >
    <div class="max-w-5xl mx-auto px-4 md:px-8 text-center">
      <!-- Stepper Bar -->
      <div class="stepper-bar relative max-w-2xl mx-auto mb-14">
        <div class="h-0.5 bg-cream w-full relative overflow-hidden rounded-full" aria-hidden="true">
          <div class="stepper-progress h-full bg-gold origin-left"></div>
        </div>
        <ol class="flex justify-between mt-4">
          <li
            v-for="(step, idx) in steps"
            :key="step"
            class="text-xs md:text-sm font-medium transition-colors duration-300"
            :class="activeStep >= idx ? 'text-maroon font-semibold' : 'text-charcoal/50'"
          >
            {{ step }}
          </li>
        </ol>
      </div>

      <!-- Closing Two-Line Statement -->
      <p class="close-statement font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal leading-tight">
        <span
          v-for="(word, idx) in closingWords"
          :key="idx"
          class="close-word inline-block mr-2.5 last:mr-0"
        >{{ word }}</span>
      </p>
    </div>
  </section>
</template>
