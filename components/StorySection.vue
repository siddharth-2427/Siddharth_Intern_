<script setup lang="ts">
import { ref } from 'vue';

interface TimelinePoint {
  yearPrefix?: number;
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

const sectionRef = ref<HTMLElement | null>(null);
const imgWrapRef = ref<HTMLDivElement | null>(null);
const countRef = ref<HTMLSpanElement | null>(null);

useGsapContext(({ gsap, isReduced, isDesktop }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('.story-heading-line', {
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

  gsap.from('.story-bar', {
    scaleX: 0,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 85%',
      once: true,
    },
  });

  gsap.to('.story-curtain', {
    xPercent: 105,
    duration: 0.85,
    ease: 'power3.inOut',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 80%',
      once: true,
    },
  });

  gsap.from('.story-para', {
    y: 28,
    opacity: 0,
    duration: 0.65,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 75%',
      once: true,
    },
  });

  gsap.from('.story-quote', {
    y: 24,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.story-quote',
      start: 'top 85%',
      once: true,
    },
  });

  gsap.from('.story-timeline-line', {
    scaleX: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.story-timeline',
      start: 'top 85%',
      end: 'bottom 65%',
      scrub: true,
    },
  });

  if (countRef.value) {
    const obj = { val: 1900 };
    gsap.to(obj, {
      val: 1957,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: countRef.value,
        start: 'top 88%',
        once: true,
      },
      onUpdate: () => {
        if (countRef.value) countRef.value.textContent = String(Math.round(obj.val));
      },
    });
  }

  if (isDesktop && imgWrapRef.value) {
    gsap.to(imgWrapRef.value, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
});
</script>

<template>
  <section
    id="story"
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="story-heading"
    class="scroll-mt-20 bg-cream py-14 lg:py-24 focus:outline-none"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <div class="mb-10 lg:mb-12">
        <h2
          id="story-heading"
          class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal overflow-hidden"
        >
          <span class="story-heading-line inline-block">Our Story, Since 1957</span>
        </h2>
        <div class="story-bar heading-bar w-16 h-1 bg-gold mt-4 rounded-full" aria-hidden="true"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <!-- Story Image with parallax + maroon curtain reveal -->
        <div ref="imgWrapRef" class="lg:col-span-5">
          <div class="curtain-wrap rounded-2xl shadow-md bg-white aspect-[4/5] md:aspect-[4/3] lg:aspect-[4/5]">
            <div class="story-curtain curtain-overlay" aria-hidden="true"></div>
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
            class="story-para"
          >
            {{ text }}
          </p>

          <!-- Pull Quote -->
          <blockquote class="story-quote border-l-4 border-gold pl-5 py-2 my-6 font-heading italic text-xl md:text-2xl text-maroon leading-snug">
            “Good biryani cannot be rushed; it asks for patience, honest spices, and respect for the grain.”
          </blockquote>
        </div>
      </div>

      <!-- 3-Point Timeline -->
      <div class="story-timeline relative mt-12 lg:mt-16 pt-8 border-t border-gold/30">
        <div
          class="story-timeline-line hidden lg:block absolute top-[38px] left-2 right-1/3 h-[2px] bg-gold/60 origin-left pointer-events-none"
          aria-hidden="true"
        ></div>
        <ol class="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          <li
            v-for="point in timeline"
            :key="point.title"
            class="flex items-start space-x-4"
          >
            <span
              class="flex-shrink-0 w-3.5 h-3.5 rounded-full bg-gold mt-1.5 ring-4 ring-cream"
              aria-hidden="true"
            ></span>
            <div>
              <h3 class="font-heading text-lg font-semibold text-charcoal">
                <span v-if="point.yearPrefix" ref="countRef">{{ point.yearPrefix }}</span>{{ point.title }}
              </h3>
              <p class="text-sm text-charcoal/80 font-light mt-1">{{ point.description }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
