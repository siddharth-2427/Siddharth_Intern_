<script setup lang="ts">
import { ref } from 'vue';

interface HubCard {
  name: string;
  caption: string;
}

const cards: HubCard[] = [
  { name: 'Biryani', caption: 'Dum-cooked every day with seeraga samba rice' },
  { name: 'Starters', caption: 'Pepper chicken and crisp spiced favourites' },
  { name: 'Meals & Combos', caption: 'Served with raita, brinjal curry and egg' },
  { name: 'Chukka', caption: 'Slow-roasted mutton and chicken in Dindigul masala' },
  { name: 'Fry', caption: 'Shallow-fried coastal and traditional cuts' },
  { name: 'Sides', caption: 'Cool onion raita and tangy kathirikai' },
];

const sectionRef = ref<HTMLElement | null>(null);
const activeCard = ref(0);

useScene(sectionRef, (tl) => {
  tl.from('.scene-d-line', { yPercent: 115, opacity: 0, duration: 0.5 })
    .from('.scene-d-hub', { scale: 0.85, opacity: 0, duration: 0.5 });

  cards.forEach((_, idx) => {
    tl.to({}, {
      duration: 0.4,
      onStart: () => { activeCard.value = idx; },
      onReverseComplete: () => { activeCard.value = Math.max(0, idx - 1); },
    });
  });

  tl.to('.scene-d-content', { opacity: 0, duration: 0.5 }, '+=0.2');
});
</script>

<template>
  <section
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="scene-d-heading"
    class="bg-cream py-16 lg:py-24 lg:min-h-screen flex items-center focus:outline-none"
  >
    <div class="scene-d-content max-w-5xl mx-auto px-4 md:px-8 w-full text-center">
      <h2 id="scene-d-heading" class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal mb-10">
        <span class="scene-d-line inline-block">One kitchen, <span class="gradient-phrase">every plate.</span></span>
      </h2>

      <!-- Central Badge -->
      <div class="scene-d-hub inline-flex flex-col items-center justify-center w-44 h-44 rounded-full bg-maroon text-white border-4 border-gold shadow-lg mb-8">
        <span class="font-heading text-lg font-bold tracking-wider text-gold">THALAPAKATTI</span>
        <span class="text-xs text-white/90 mt-1">Dindigul biryani</span>
      </div>

      <!-- 6 Connected Cards -->
      <ul class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 max-w-3xl mx-auto">
        <li
          v-for="(card, idx) in cards"
          :key="card.name"
          class="rounded-2xl bg-white p-4 border-2 transition-all duration-300 text-left"
          :class="activeCard === idx ? 'border-gold shadow-md scale-[1.02]' : 'border-gold/20 opacity-85'"
        >
          <h3 class="font-heading text-lg font-semibold text-charcoal">{{ card.name }}</h3>
          <p class="text-xs text-charcoal/80 font-light mt-1">{{ card.caption }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
