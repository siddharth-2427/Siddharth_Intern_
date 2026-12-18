<script setup lang="ts">
const asset = useAssetUrl();
const { heroOffset } = useParallax();
const { tiltStyle, onPointerMove, onPointerLeave } = useTilt(6);

const headlineWords = [
  { text: 'Craving', isGold: false },
  { text: 'real', isGold: false },
  { text: 'biryani?', isGold: true },
];
</script>

<template>
  <section
    id="about"
    tabindex="-1"
    aria-labelledby="about-heading"
    class="scroll-mt-20 relative overflow-hidden py-14 lg:py-24 focus:outline-none"
  >
    <!-- Decorative floating spice shapes -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <span class="spice-drift-1 absolute top-12 left-[8%] w-3 h-3 rounded-full bg-gold/30"></span>
      <span class="spice-drift-2 absolute top-1/3 left-[44%] w-2.5 h-2.5 rounded-full bg-maroon/15"></span>
      <svg class="spice-drift-1 absolute bottom-16 left-[18%] w-6 h-6 text-gold/30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M12 2C7 7 5 12 12 22C19 12 17 7 12 2Z" />
      </svg>
    </div>

    <div class="relative max-w-6xl mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <!-- Text Column -->
        <div class="lg:col-span-6">
          <h1
            id="about-heading"
            class="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-tight"
          >
            <span
              v-for="(word, idx) in headlineWords"
              :key="word.text"
              data-reveal="fade-up"
              :data-delay="idx * 120"
              class="inline-block mr-3 last:mr-0"
              :class="word.isGold ? 'gold-shimmer-text italic' : ''"
            >
              {{ word.text }}
            </span>
          </h1>

          <div data-reveal="fade-in" data-delay="360">
            <div class="heading-bar w-16 h-1 bg-gold mt-5 mb-6 rounded-full" aria-hidden="true"></div>
          </div>

          <p
            data-reveal="fade-up"
            data-delay="440"
            class="text-base md:text-lg text-charcoal/85 font-light leading-relaxed max-w-xl"
          >
            Dindigul-style biryani made with seeraga samba rice and hand-ground spices, the way it has been served for generations.
          </p>

          <!-- Decorative non-clickable social icons & scroll indicator -->
          <div
            data-reveal="fade-up"
            data-delay="540"
            class="mt-8 flex items-center space-x-6 text-maroon/75"
            aria-hidden="true"
          >
            <div class="flex items-center space-x-4">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 4l16 16M20 4L4 20" />
              </svg>
            </div>
            <span class="h-4 w-px bg-charcoal/20"></span>
            <div class="flex items-center space-x-2 text-xs uppercase tracking-widest text-charcoal/70">
              <svg class="scroll-bob w-4 h-4 text-gold" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
              <span>Scroll</span>
            </div>
          </div>
        </div>

        <!-- Hero Image Column (eagerly loaded, parallax + laptop tilt) -->
        <div class="lg:col-span-6">
          <div
            class="relative lg:-mr-24 xl:-mr-32"
            :style="{ transform: `translateY(${heroOffset}px)` }"
          >
            <div
              data-reveal="scale-in"
              data-delay="180"
              class="hero-blob hero-blob-animate overflow-hidden shadow-xl bg-cream aspect-[4/3] lg:aspect-[5/4]"
              :style="tiltStyle"
              @pointermove="onPointerMove"
              @pointerleave="onPointerLeave"
            >
              <img
                :src="asset('images/hero-biryani.jpg')"
                alt="Steaming Dindigul-style seeraga samba biryani served in a traditional pot"
                width="800"
                height="640"
                fetchpriority="high"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
