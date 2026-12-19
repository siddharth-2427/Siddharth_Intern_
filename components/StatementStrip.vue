<script setup lang="ts">
import { ref } from 'vue';

const words = 'Seventy years of one recipe.'.split(' ');
const sectionRef = ref<HTMLElement | null>(null);

useGsapContext(({ gsap, isReduced }) => {
  if (isReduced || !sectionRef.value) return;

  const wordEls = sectionRef.value.querySelectorAll('.statement-word');
  gsap.fromTo(
    wordEls,
    { opacity: 0.2 },
    {
      opacity: 1,
      stagger: 0.15,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%',
        end: 'bottom 55%',
        scrub: true,
      },
    }
  );
});
</script>

<template>
  <section
    ref="sectionRef"
    aria-label="Heritage statement"
    class="py-12 lg:py-20 bg-white"
  >
    <div class="max-w-5xl mx-auto px-4 md:px-8 text-center">
      <p class="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-maroon leading-tight">
        <span
          v-for="(word, idx) in words"
          :key="idx"
          class="statement-word inline-block mr-3 last:mr-0"
        >{{ word }}</span>
      </p>
    </div>
  </section>
</template>
