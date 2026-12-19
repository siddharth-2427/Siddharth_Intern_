<script setup lang="ts">
import { ref } from 'vue';

const row1 = [
  'Chicken Dum Biryani',
  'Mutton Biryani',
  'Pepper Chicken',
  'Chicken 65',
  'Mutton Chukka',
  'Prawn Biryani',
];

const row2 = [
  'Since 1957',
  'Seeraga samba rice',
  'Dum cooked',
  'Hand-ground masala',
  'Dindigul tradition',
];

const wrapRef = ref<HTMLDivElement | null>(null);
const track1Ref = ref<HTMLDivElement | null>(null);
const track2Ref = ref<HTMLDivElement | null>(null);
const isPaused = ref(false);

useGsapContext(({ gsap, ScrollTrigger, isReduced }) => {
  if (isReduced || !track1Ref.value || !track2Ref.value || !wrapRef.value) return;

  const tween1 = gsap.to(track1Ref.value, {
    xPercent: -50,
    duration: 28,
    ease: 'none',
    repeat: -1,
  });

  const tween2 = gsap.fromTo(
    track2Ref.value,
    { xPercent: -50 },
    {
      xPercent: 0,
      duration: 34,
      ease: 'none',
      repeat: -1,
    }
  );

  ScrollTrigger.create({
    trigger: wrapRef.value,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      if (isPaused.value) {
        tween1.timeScale(0);
        tween2.timeScale(0);
        return;
      }
      const boost = Math.min(2.5, 1 + Math.abs(self.getVelocity()) / 900);
      tween1.timeScale(boost);
      tween2.timeScale(boost);
    },
  });
});

function setPaused(val: boolean) {
  isPaused.value = val;
}
</script>

<template>
  <div
    ref="wrapRef"
    tabindex="0"
    class="bg-maroon text-cream py-4 overflow-hidden border-y border-gold/30 select-none space-y-2 focus-on-dark"
    aria-hidden="true"
    @pointerenter="setPaused(true)"
    @pointerleave="setPaused(false)"
    @focus="setPaused(true)"
    @blur="setPaused(false)"
  >
    <!-- Row 1: Dish names separated by gold diamonds -->
    <div ref="track1Ref" class="flex w-max">
      <div v-for="copy in 2" :key="`r1-${copy}`" class="flex items-center space-x-8 pr-8">
        <span
          v-for="(item, idx) in row1"
          :key="`r1-${copy}-${idx}`"
          class="flex items-center space-x-8 whitespace-nowrap font-heading text-sm md:text-base tracking-wider uppercase"
        >
          <span>{{ item }}</span>
          <span class="w-2 h-2 bg-gold rotate-45 inline-block"></span>
        </span>
      </div>
    </div>

    <!-- Row 2: Heritage phrases scrolling opposite direction -->
    <div ref="track2Ref" class="flex w-max motion-reduce:hidden">
      <div v-for="copy in 2" :key="`r2-${copy}`" class="flex items-center space-x-8 pr-8">
        <span
          v-for="(item, idx) in row2"
          :key="`r2-${copy}-${idx}`"
          class="flex items-center space-x-8 whitespace-nowrap font-body text-xs md:text-sm tracking-widest uppercase text-gold/90"
        >
          <span>{{ item }}</span>
          <span class="w-1.5 h-1.5 rounded-full bg-cream/60 inline-block"></span>
        </span>
      </div>
    </div>
  </div>
</template>
