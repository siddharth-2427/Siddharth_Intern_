<script setup lang="ts">
interface TimelinePoint {
  title: string;
  description: string;
}

const paragraphs: string[] = [
  'What began as a small, unassuming eatery in the town of Dindigul in 1957 was built on a simple idea: serve honest, flavourful biryani cooked fresh every day. Locals gathered around modest tables for a plate that felt both comforting and unmistakable.',
  'At the heart of the kitchen was a signature masala, roasted and ground by hand using whole spices. Rather than relying on shortcuts, each batch was prepared to balance warmth, aroma, and depth without overpowering the meat.',
  'Equally important was the choice of grain. Short-grain seeraga samba rice—prized in Tamil Nadu for its delicate fragrance and ability to absorb spice—gave the biryani its distinct texture and character, setting it apart from long-grain styles.',
  'Over the decades, kitchens grew and new dining rooms opened, yet the core recipe has remained unchanged. Every pot is still layered, sealed, and cooked slowly so that each serving tastes much like it did in the beginning.',
];

const timeline: TimelinePoint[] = [
  {
    title: '1957: The first shop',
    description: 'Humble beginnings in Dindigul, serving freshly cooked dum biryani to the local community.',
  },
  {
    title: 'Growing years',
    description: 'Word of the seeraga samba biryani spread across towns while the hand-ground masala stayed true.',
  },
  {
    title: 'Today',
    description: 'Continuing the same Dindigul tradition for families and biryani lovers every day.',
  },
];
</script>

<template>
  <section
    id="story"
    tabindex="-1"
    aria-labelledby="story-heading"
    class="scroll-mt-20 bg-cream py-14 lg:py-24 focus:outline-none"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <div class="reveal mb-10 lg:mb-12">
        <h2
          id="story-heading"
          class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal"
        >
          Our Story, Since 1957
        </h2>
        <div class="heading-bar w-16 h-1 bg-gold mt-4 rounded-full" aria-hidden="true"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Story Image -->
        <div class="lg:col-span-5 reveal">
          <div class="overflow-hidden rounded-2xl shadow-md bg-white aspect-[4/5] md:aspect-[4/3] lg:aspect-[4/5]">
            <ScrollImage
              src="images/story.jfif"
              alt="Traditional spices and seeraga samba rice used in Dindigul biryani"
              :width="640"
              :height="800"
              img-class="w-full h-full object-cover"
            />
          </div>
        </div>

        <!-- Editorial Copy & Pull Quote -->
        <div class="lg:col-span-7 space-y-5 text-charcoal/85 font-light leading-relaxed">
          <p
            v-for="(text, idx) in paragraphs"
            :key="idx"
            class="reveal"
            :style="{ transitionDelay: `${idx * 100}ms` }"
          >
            {{ text }}
          </p>

          <!-- Pull Quote -->
          <blockquote
            class="reveal quote-border pl-5 py-2 my-6 font-heading italic text-xl md:text-2xl text-maroon leading-snug"
            style="transition-delay: 350ms"
          >
            “Good biryani cannot be rushed; it asks for patience, honest spices, and respect for the grain.”
          </blockquote>
        </div>
      </div>

      <!-- 3-Point Timeline (Vertical on Mobile, Horizontal Row on Laptop) -->
      <div class="mt-12 lg:mt-16 pt-8 border-t border-gold/30">
        <ol class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <li
            v-for="(point, idx) in timeline"
            :key="point.title"
            class="reveal flex items-start space-x-4"
            :style="{ transitionDelay: `${idx * 120}ms` }"
          >
            <span
              class="pop-in flex-shrink-0 w-3.5 h-3.5 rounded-full bg-gold mt-1.5"
              :style="{ transitionDelay: `${idx * 150}ms` }"
              aria-hidden="true"
            ></span>
            <div>
              <h3 class="font-heading text-lg font-semibold text-charcoal">{{ point.title }}</h3>
              <p class="text-sm text-charcoal/80 font-light mt-1">{{ point.description }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
