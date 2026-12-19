<script setup lang="ts">
import { ref } from 'vue';

interface FoodCategory {
  title: string;
  description: string;
}

const categories: FoodCategory[] = [
  {
    title: "Biryani's:",
    description: 'Chicken, mutton and special varieties cooked dum style with seeraga samba rice.',
  },
  {
    title: 'Starters:',
    description: 'Pepper chicken, chicken 65 and other spicy favourites.',
  },
  {
    title: 'Meals & Combos:',
    description: 'Biryani combos served with raita, brinjal curry and egg.',
  },
];

const sectionRef = ref<HTMLElement | null>(null);
const imgWrapRef = ref<HTMLDivElement | null>(null);

useGsapContext(({ gsap, isReduced, isDesktop }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('.our-food-heading-line', {
    yPercent: 115,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 85%',
      once: true,
    },
  });

  gsap.from('.our-food-bar', {
    scaleX: 0,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 85%',
      once: true,
    },
  });

  gsap.to('.our-food-curtain', {
    xPercent: 105,
    duration: 0.85,
    ease: 'power3.inOut',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 80%',
      once: true,
    },
  });

  gsap.from('.our-food-media', {
    scale: 1.15,
    duration: 0.95,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 80%',
      once: true,
    },
  });

  if (isDesktop && imgWrapRef.value) {
    gsap.to(imgWrapRef.value, {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    const cards = sectionRef.value.querySelectorAll<HTMLElement>('.our-food-card');
    cards.forEach((card, idx) => {
      if (idx < cards.length - 1) {
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.75,
          ease: 'none',
          scrollTrigger: {
            trigger: cards[idx + 1],
            start: 'top 75%',
            end: 'top 30%',
            scrub: true,
          },
        });
      }
    });
  }
});
</script>

<template>
  <section
    id="our-food"
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="our-food-heading"
    class="scroll-mt-20 py-14 lg:py-24 bg-white focus:outline-none"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <!-- Left: Large Rounded Image with Maroon Curtain Reveal + Parallax -->
        <div ref="imgWrapRef" class="lg:col-span-6 lg:sticky lg:top-28">
          <div class="curtain-wrap rounded-[2.5rem] shadow-lg bg-cream aspect-[4/3]">
            <div class="our-food-curtain curtain-overlay" aria-hidden="true"></div>
            <div class="our-food-media w-full h-full">
              <div class="ken-burns w-full h-full">
                <ScrollImage
                  src="images/our-food.jpg"
                  alt="Traditional Dindigul biryani spread with starters and accompaniments"
                  :width="800"
                  :height="600"
                  img-class="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Heading & Sticky Stacking Cards -->
        <div class="lg:col-span-6">
          <h2
            id="our-food-heading"
            class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal tracking-wide overflow-hidden"
          >
            <span class="our-food-heading-line inline-block">OUR FOOD</span>
          </h2>
          <div class="our-food-bar heading-bar w-16 h-1 bg-gold mt-4 mb-8 rounded-full" aria-hidden="true"></div>

          <ul class="space-y-6 lg:space-y-10">
            <li
              v-for="(item, idx) in categories"
              :key="item.title"
              tabindex="0"
              :style="{ top: `${112 + idx * 16}px` }"
              class="our-food-card lg:sticky group relative flex items-start space-x-4 rounded-2xl bg-cream border border-gold/25 p-6 shadow-md transition-all duration-300 ease-out hover:-translate-y-1 focus-visible:-translate-y-1"
            >
              <span
                class="absolute left-0 top-3 bottom-3 w-1 bg-gold rounded-full origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100"
                aria-hidden="true"
              ></span>
              <span
                class="flex-shrink-0 w-8 h-8 rounded-full bg-gold/15 text-goldtext flex items-center justify-center mt-0.5 transition-transform duration-300 group-hover:rotate-90 group-focus-visible:rotate-90"
                aria-hidden="true"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <p class="text-charcoal/85 font-light leading-relaxed transition-transform duration-300 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5">
                <strong class="font-semibold text-charcoal">{{ item.title }}</strong> {{ item.description }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
