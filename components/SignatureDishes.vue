<script setup lang="ts">
import { ref } from 'vue';

interface SignatureDish {
  name: string;
  description: string;
  image: string;
  alt: string;
}

const dishes: SignatureDish[] = [
  {
    name: 'Chicken Dum Biryani',
    description: 'Tender chicken slow-cooked with fragrant seeraga samba rice and freshly ground Dindigul spices.',
    image: 'images/dish-1.jfif',
    alt: 'Chicken Dum Biryani made with seeraga samba rice',
  },
  {
    name: 'Mutton Biryani',
    description: 'Succulent mutton pieces layered with spiced stock and short-grain rice, sealed and steamed on dum.',
    image: 'images/dish-2.jfif',
    alt: 'Mutton Biryani cooked in traditional Dindigul style',
  },
  {
    name: 'Pepper Chicken',
    description: 'Pan-roasted chicken tossed with freshly cracked black pepper, curry leaves, and shallots.',
    image: 'images/dish-3.jfif',
    alt: 'Pepper Chicken starter tossed with crushed black pepper',
  },
  {
    name: 'Chicken 65',
    description: 'Crisp, spiced boneless bites finished with fried curry leaves and a squeeze of lime.',
    image: 'images/dish-4.jpeg',
    alt: 'Crispy spiced Chicken 65 starter',
  },
];

const sectionRef = ref<HTMLElement | null>(null);
const activeIndex = ref(0);

useGsapContext(({ gsap, ScrollTrigger, isReduced, isDesktop }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('.sig-heading-line', {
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

  gsap.from('.sig-bar', {
    scaleX: 0,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 85%',
      once: true,
    },
  });

  if (isDesktop) {
    const items = sectionRef.value.querySelectorAll<HTMLElement>('.sig-desktop-item');
    items.forEach((item, idx) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => {
          activeIndex.value = idx;
        },
        onEnterBack: () => {
          activeIndex.value = idx;
        },
      });
    });
  } else {
    gsap.from('.sig-mobile-card', {
      y: 40,
      opacity: 0,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%',
        once: true,
      },
    });
  }
});
</script>

<template>
  <section
    id="signature-dishes"
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="signature-dishes-heading"
    class="scroll-mt-20 relative bg-maroon pattern-overlay pattern-drift py-14 lg:py-24 pb-24 lg:pb-32 text-white focus:outline-none focus-on-dark"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <!-- Centered Heading -->
      <div class="text-center mb-12 lg:mb-16">
        <h2
          id="signature-dishes-heading"
          class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-white overflow-hidden"
        >
          <span class="sig-heading-line inline-block">SIGNATURE DISHES</span>
        </h2>
        <div class="sig-bar heading-bar heading-bar-center w-16 h-1 bg-gold mx-auto mt-4 rounded-full" aria-hidden="true"></div>
      </div>

      <!-- Laptop (lg:) Sticky Two-Column Showcase -->
      <div class="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
        <!-- Left: Vertical List of Dishes -->
        <div class="lg:col-span-6 space-y-24 py-8">
          <article
            v-for="(dish, idx) in dishes"
            :key="dish.name"
            tabindex="0"
            class="sig-desktop-item relative pl-6 py-4 transition-opacity duration-500 focus-on-dark"
            :class="activeIndex === idx ? 'opacity-100' : 'opacity-40'"
            @focus="activeIndex = idx"
          >
            <span
              class="absolute left-0 top-4 bottom-4 w-1 bg-gold rounded-full origin-top transition-transform duration-500"
              :class="activeIndex === idx ? 'scale-y-100' : 'scale-y-0'"
              aria-hidden="true"
            ></span>
            <p class="text-xs uppercase tracking-widest text-gold font-medium mb-2" aria-hidden="true">
              0{{ idx + 1 }} / 0{{ dishes.length }}
            </p>
            <h3 class="font-heading text-3xl font-semibold text-white">{{ dish.name }}</h3>
            <p class="text-base text-white/90 font-light mt-3 leading-relaxed max-w-md">
              {{ dish.description }}
            </p>
          </article>
        </div>

        <!-- Right: Sticky Image Panel -->
        <div class="lg:col-span-6 lg:sticky lg:top-28">
          <div class="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-maroondark">
            <div
              v-for="(dish, idx) in dishes"
              :key="dish.image"
              class="absolute inset-0 transition-all duration-700 ease-out"
              :class="activeIndex === idx ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'"
            >
              <ScrollImage
                :src="dish.image"
                :alt="dish.alt"
                :width="600"
                :height="750"
                img-class="w-full h-full object-cover"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden="true"></div>
            </div>
            <div
              class="absolute bottom-5 right-6 z-20 font-heading text-sm tracking-widest text-gold bg-maroondark/80 px-3 py-1.5 rounded-full"
              aria-hidden="true"
            >
              0{{ activeIndex + 1 }} / 0{{ dishes.length }}
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile & Tablet (< 1024px) Vertical Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
        <article
          v-for="dish in dishes"
          :key="dish.name"
          tabindex="0"
          class="sig-mobile-card group relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4] bg-maroondark focus-on-dark"
        >
          <ScrollImage
            :src="dish.image"
            :alt="dish.alt"
            :width="600"
            :height="1400"
            img-class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
            aria-hidden="true"
          ></div>
          <div class="absolute bottom-0 left-0 right-0 p-6">
            <h3 class="font-heading text-2xl font-semibold text-white">{{ dish.name }}</h3>
            <p class="text-sm text-white/90 font-light mt-2 leading-relaxed">{{ dish.description }}</p>
          </div>
        </article>
      </div>
    </div>

    <!-- Curved bottom edge with slow horizontal drift -->
    <div class="wave-drift absolute bottom-0 -left-4 -right-4 overflow-hidden leading-none pointer-events-none" aria-hidden="true">
      <svg class="relative block w-[106%] h-10 md:h-16 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,0 C300,110 900,110 1200,0 L1200,120 L0,120 Z" fill="currentColor"></path>
      </svg>
    </div>
  </section>
</template>
