<script setup lang="ts">
interface TimelinePoint {
  yearPrefix?: number;
  title: string;
  description: string;
}

const { storyOffset } = useParallax();

const headingChars = 'Our Story, Since 1957'.split('');

const paragraphs: string[] = [
  'What began as a small, unassuming eatery in the town of Dindigul in 1957 was built on a simple idea: serve honest, flavourful biryani cooked fresh every day. Locals gathered around modest tables for a plate that felt both comforting and unmistakable.',
  'At the heart of the kitchen was a signature masala, roasted and ground by hand using whole spices. Rather than relying on shortcuts, each batch was prepared to balance warmth, aroma, and depth without overpowering the meat.',
  'Equally important was the choice of grain. Short-grain seeraga samba rice—prized in Tamil Nadu for its delicate fragrance and ability to absorb spice—gave the biryani its distinct texture and character, setting it apart from long-grain styles.',
  'Over the decades, kitchens grew and new dining rooms opened, yet the core recipe has remained unchanged. Every pot is still layered, sealed, and cooked slowly so that each serving tastes much like it did in the beginning.',
];

const quoteWords = '“Good biryani cannot be rushed; it asks for patience, honest spices, and respect for the grain.”'.split(' ');

const timeline: TimelinePoint[] = [
  {
    yearPrefix: 1957,
    title: ': The first shop',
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
    class="scroll-mt-20 bg-cream py-14 lg:py-24 transition-colors duration-700 focus:outline-none"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <div data-reveal="fade-in" class="mb-10 lg:mb-12">
        <h2
          id="story-heading"
          data-reveal="split-text"
          class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal overflow-hidden"
        >
          <span
            v-for="(ch, i) in headingChars"
            :key="i"
            class="split-char"
          >{{ ch === ' ' ? '\u00A0' : ch }}</span>
        </h2>
        <div class="heading-bar w-16 h-1 bg-gold mt-4 rounded-full" aria-hidden="true"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Story Image with parallax + maroon curtain reveal -->
        <div class="lg:col-span-5" :style="{ transform: `translateY(${storyOffset}px)` }">
          <div data-reveal="curtain" class="curtain-wrap rounded-2xl shadow-md bg-white aspect-[4/5] md:aspect-[4/3] lg:aspect-[4/5]">
            <div class="curtain-overlay" aria-hidden="true"></div>
            <div class="curtain-media w-full h-full">
              <ScrollImage
                src="images/story.jfif"
                alt="Traditional spices and seeraga samba rice used in Dindigul biryani"
                :width="640"
                :height="800"
                img-class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <!-- Editorial Copy & Pull Quote -->
        <div class="lg:col-span-7 space-y-5 text-charcoal/85 font-light leading-relaxed">
          <p
            v-for="(text, idx) in paragraphs"
            :key="idx"
            data-reveal="fade-up"
            :data-delay="idx * 120"
          >
            {{ text }}
          </p>

          <!-- Pull Quote: word-by-word reveal + growing gold border -->
          <blockquote
            data-reveal="fade-in"
            class="quote-border pl-5 py-2 my-6 font-heading italic text-xl md:text-2xl text-maroon leading-snug"
          >
            <span
              v-for="(word, idx) in quoteWords"
              :key="idx"
              data-reveal="fade-up"
              :data-delay="idx * 45"
              class="inline-block mr-1.5"
            >{{ word }}</span>
          </blockquote>
        </div>
      </div>

      <!-- 3-Point Timeline -->
      <div data-reveal="fade-in" class="relative mt-12 lg:mt-16 pt-8 border-t border-gold/30">
        <div
          class="timeline-line hidden lg:block absolute top-[38px] left-2 right-1/3 h-[2px] bg-gold/60 pointer-events-none"
          aria-hidden="true"
        ></div>
        <ol class="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          <li
            v-for="(point, idx) in timeline"
            :key="point.title"
            data-reveal="fade-up"
            :data-delay="idx * 140"
            class="flex items-start space-x-4"
          >
            <span
              class="pop-in dot-ring-pulse flex-shrink-0 w-3.5 h-3.5 rounded-full bg-gold mt-1.5 ring-4 ring-cream"
              :style="{ transitionDelay: `${idx * 150}ms` }"
              aria-hidden="true"
            ></span>
            <div>
              <h3 class="font-heading text-lg font-semibold text-charcoal">
                <span
                  v-if="point.yearPrefix"
                  data-reveal="count-up"
                  data-start="1900"
                  :data-target="point.yearPrefix"
                >{{ point.yearPrefix }}</span>{{ point.title }}
              </h3>
              <p class="text-sm text-charcoal/80 font-light mt-1">{{ point.description }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
