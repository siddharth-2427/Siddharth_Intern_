<script setup lang="ts">
import { ref } from 'vue';

const yearsSince1957 = new Date().getFullYear() - 1957;

const sectionRef = ref<HTMLElement | null>(null);
const yearRef = ref<HTMLSpanElement | null>(null);
const yearsCountRef = ref<HTMLSpanElement | null>(null);

useGsapContext(({ gsap, isReduced }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('.bento-tile', {
    y: 36,
    rotation: 2,
    opacity: 0,
    duration: 0.65,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 82%',
      once: true,
    },
  });

  if (yearRef.value) {
    const obj = { val: 1900 };
    gsap.to(obj, {
      val: 1957,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: yearRef.value,
        start: 'top 88%',
        once: true,
      },
      onUpdate: () => {
        if (yearRef.value) yearRef.value.textContent = String(Math.round(obj.val));
      },
    });
  }

  if (yearsCountRef.value) {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: yearsSince1957,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: yearsCountRef.value,
        start: 'top 88%',
        once: true,
      },
      onUpdate: () => {
        if (yearsCountRef.value) yearsCountRef.value.textContent = String(Math.round(obj.val));
      },
    });
  }
});
</script>

<template>
  <section
    ref="sectionRef"
    aria-label="Key kitchen facts"
    class="py-12 lg:py-20 bg-white"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <ul class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
        <li class="bento-tile rounded-2xl p-6 bg-cream border border-gold/25">
          <p class="font-heading text-3xl md:text-4xl font-bold text-maroon">
            <span ref="yearRef">1957</span>
          </p>
          <p class="text-sm text-charcoal/80 mt-1">Since</p>
        </li>

        <li class="bento-tile rounded-2xl p-6 bg-[#FAF0D7] border border-gold/30">
          <p class="font-heading text-3xl md:text-4xl font-bold text-maroon">
            <span ref="yearsCountRef">{{ yearsSince1957 }}</span> years
          </p>
          <p class="text-sm text-charcoal/80 mt-1">of one recipe</p>
        </li>

        <li class="bento-tile rounded-2xl p-6 bg-[#F6EAEA] border border-maroon/15">
          <p class="font-heading text-xl md:text-2xl font-bold text-maroon">Seeraga samba</p>
          <p class="text-sm text-charcoal/80 mt-1">the rice</p>
        </li>

        <li class="bento-tile rounded-2xl p-6 bg-[#EEF3EC] border border-charcoal/10">
          <p class="font-heading text-xl md:text-2xl font-bold text-charcoal">Hand-ground</p>
          <p class="text-sm text-charcoal/80 mt-1">the masala</p>
        </li>

        <li class="bento-tile col-span-2 md:col-span-1 rounded-2xl p-6 bg-cream border border-gold/25">
          <p class="font-heading text-xl md:text-2xl font-bold text-maroon">Dum</p>
          <p class="text-sm text-charcoal/80 mt-1">the method</p>
        </li>
      </ul>
    </div>
  </section>
</template>
