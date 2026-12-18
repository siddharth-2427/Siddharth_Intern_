<script setup lang="ts">
interface FoodCategory {
  title: string;
  description: string;
}

const headingChars = 'OUR FOOD'.split('');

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
</script>

<template>
  <section
    id="our-food"
    tabindex="-1"
    aria-labelledby="our-food-heading"
    class="scroll-mt-20 py-14 lg:py-24 bg-white transition-colors duration-700 focus:outline-none"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <!-- Left: Large Rounded Image with Maroon Curtain Reveal + Ken Burns -->
        <div class="lg:col-span-6">
          <div data-reveal="curtain" class="curtain-wrap rounded-[2.5rem] shadow-lg bg-cream aspect-[4/3]">
            <div class="curtain-overlay" aria-hidden="true"></div>
            <div class="curtain-media w-full h-full">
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

        <!-- Right: Heading & Three Items -->
        <div class="lg:col-span-6">
          <div data-reveal="fade-in">
            <h2
              id="our-food-heading"
              data-reveal="split-text"
              class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal tracking-wide overflow-hidden"
            >
              <span
                v-for="(ch, i) in headingChars"
                :key="i"
                class="split-char"
              >{{ ch === ' ' ? '\u00A0' : ch }}</span>
            </h2>
            <div class="heading-bar w-16 h-1 bg-gold mt-4 mb-8 rounded-full" aria-hidden="true"></div>
          </div>

          <ul class="space-y-6">
            <li
              v-for="(item, idx) in categories"
              :key="item.title"
              tabindex="0"
              data-reveal="slide-right"
              :data-delay="(idx + 1) * 120"
              class="group relative flex items-start space-x-4 rounded-lg p-2 -m-2 pl-4 transition-colors"
            >
              <span
                class="absolute left-0 top-2 bottom-2 w-1 bg-gold rounded-full origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100 group-focus-visible:scale-y-100"
                aria-hidden="true"
              ></span>
              <span
                class="plus-spin flex-shrink-0 w-8 h-8 rounded-full bg-gold/15 text-goldtext flex items-center justify-center mt-0.5 transition-transform duration-300 group-hover:rotate-90 group-focus-visible:rotate-90"
                :style="{ transitionDelay: `${(idx + 1) * 120 + 80}ms` }"
                aria-hidden="true"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <p class="text-charcoal/85 font-light leading-relaxed transition-transform duration-300 group-hover:translate-x-2 group-focus-visible:translate-x-2">
                <strong class="font-semibold text-charcoal">{{ item.title }}</strong> {{ item.description }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
