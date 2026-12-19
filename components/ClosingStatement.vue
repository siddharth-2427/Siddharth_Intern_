<script setup lang="ts">
import { ref } from 'vue';

const sectionRef = ref<HTMLElement | null>(null);

useGsapContext(({ gsap, isReduced }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('.closing-line', {
    yPercent: 115,
    opacity: 0,
    duration: 0.75,
    stagger: 0.14,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 85%',
      once: true,
    },
  });
});
</script>

<template>
  <section
    ref="sectionRef"
    aria-label="Closing invitation"
    class="py-12 lg:py-20 bg-white text-center"
  >
    <div class="max-w-4xl mx-auto px-4 md:px-8">
      <p class="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal leading-tight">
        <span class="block overflow-hidden">
          <span class="closing-line inline-block">Come hungry.</span>
        </span>
        <span class="block overflow-hidden">
          <span class="closing-line inline-block">
            Leave <span class="gold-shimmer-text italic">happy.</span>
          </span>
        </span>
      </p>
    </div>
  </section>
</template>
