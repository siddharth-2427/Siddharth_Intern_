<script setup lang="ts">
interface SignatureDish {
  name: string;
  description: string;
  image: string;
  alt: string;
}

const headingChars = 'SIGNATURE DISHES'.split('');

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

const { tiltStyle, onPointerMove, onPointerLeave } = useTilt(8);
const activeCard = ref<number | null>(null);
</script>

<template>
  <section
    id="signature-dishes"
    tabindex="-1"
    aria-labelledby="signature-dishes-heading"
    class="scroll-mt-20 relative bg-maroon pattern-overlay pattern-drift py-14 lg:py-24 pb-24 lg:pb-32 text-white overflow-hidden transition-colors duration-700 focus:outline-none focus-on-dark"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <!-- Centered Heading -->
      <div data-reveal="fade-in" class="text-center mb-12">
        <h2
          id="signature-dishes-heading"
          data-reveal="split-text"
          class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-white overflow-hidden"
        >
          <span
            v-for="(ch, i) in headingChars"
            :key="i"
            class="split-char"
          >{{ ch === ' ' ? '\u00A0' : ch }}</span>
        </h2>
        <div class="heading-bar heading-bar-center w-16 h-1 bg-gold mx-auto mt-4 rounded-full" aria-hidden="true"></div>
      </div>

      <!-- 4-Card Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7">
        <article
          v-for="(dish, idx) in dishes"
          :key="dish.name"
          tabindex="0"
          data-reveal="rotate-in"
          :data-delay="idx * 120"
          :style="activeCard === idx ? tiltStyle : undefined"
          class="group relative rounded-2xl overflow-hidden shadow-xl aspect-[3/4] bg-maroondark focus-on-dark transition-shadow duration-300 hover:shadow-2xl focus-visible:shadow-2xl"
          @pointerenter="activeCard = idx"
          @pointermove="onPointerMove"
          @pointerleave="onPointerLeave(); activeCard = null"
        >
          <div class="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.08] group-focus-visible:scale-[1.08]">
            <ScrollImage
              :src="dish.image"
              :alt="dish.alt"
              :width="600"
              :height="800"
              img-class="w-full h-full object-cover"
            />
          </div>
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent transition-colors duration-300 group-hover:from-black/95 group-focus-visible:from-black/95"
            aria-hidden="true"
          ></div>
          <div class="card-shine" aria-hidden="true"></div>
          <div class="absolute bottom-0 left-0 right-0 p-6 transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5">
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
