<script setup lang="ts">
import { ref } from 'vue';

const sectionRef = ref<HTMLElement | null>(null);

useScene(sectionRef, (tl) => {
  tl.from('.tm-line-1', { yPercent: 115, opacity: 0, duration: 0.6 })
    .from('.tm-line-2', { y: 20, opacity: 0, duration: 0.5 }, '-=0.2')
    .to('.tm-content', { y: -30, opacity: 0, duration: 0.5 }, '+=0.4');
});
</script>

<template>
  <section
    ref="sectionRef"
    tabindex="-1"
    aria-label="Daily commitment"
    class="bg-cream py-16 lg:py-24 lg:min-h-[70vh] flex items-center justify-center text-center focus:outline-none"
  >
    <div class="tm-content max-w-4xl mx-auto px-4 md:px-8">
      <p class="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal overflow-hidden">
        <span class="tm-line-1 inline-block">
          One recipe. <span class="gradient-phrase">Every day.</span>
        </span>
      </p>
      <p class="tm-line-2 mt-4 text-base md:text-xl text-charcoal/80 font-light">
        The same Dindigul masala, the same seeraga samba grain, the same slow dum.
      </p>
    </div>
  </section>
</template>
