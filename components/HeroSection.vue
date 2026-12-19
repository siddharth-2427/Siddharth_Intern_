<script setup lang="ts">
import { ref } from 'vue';

const asset = useAssetUrl();
const { tiltStyle, onPointerMove, onPointerLeave } = useTilt(6);

const heroRef = ref<HTMLElement | null>(null);
const blobWrapRef = ref<HTMLElement | null>(null);
const textWrapRef = ref<HTMLElement | null>(null);
const showMosaic = ref(true);
const showCaret = ref(true);

const mosaicColors = ['bg-maroon', 'bg-gold', 'bg-cream', 'bg-maroondark/90'];
const mosaicCells = Array.from({ length: 48 }, (_, i) => mosaicColors[i % mosaicColors.length]);

const dishTiles = [
  { label: 'Biryani Pot', icon: 'pot' },
  { label: 'Chicken', icon: 'chicken' },
  { label: 'Egg', icon: 'egg' },
  { label: 'Spice', icon: 'spice' },
];

function onMagneticMove(e: PointerEvent) {
  if (window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const x = Math.max(-8, Math.min(8, (e.clientX - (rect.left + rect.width / 2)) * 0.35));
  const y = Math.max(-8, Math.min(8, (e.clientY - (rect.top + rect.height / 2)) * 0.35));
  target.style.transform = `translate(${x}px, ${y}px)`;
}

function onMagneticLeave(e: PointerEvent) {
  const target = e.currentTarget as HTMLElement;
  target.style.transform = 'translate(0px, 0px)';
}

useGsapContext(({ gsap, isReduced, isDesktop }) => {
  if (isReduced) {
    showMosaic.value = false;
    showCaret.value = false;
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to('.hero-mosaic-cell', {
    scale: 0,
    opacity: 0,
    duration: 0.5,
    stagger: { amount: 0.7, from: 'random' },
    ease: 'power2.in',
    onComplete: () => {
      showMosaic.value = false;
    },
  })
    .fromTo(
      '.hero-caret',
      { opacity: 1 },
      {
        opacity: 0,
        duration: 0.22,
        repeat: 3,
        yoyo: true,
        onComplete: () => {
          showCaret.value = false;
        },
      },
      '-=0.35'
    )
    .from(
      '.hero-line-inner',
      {
        yPercent: 115,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
      },
      '-=0.1'
    )
    .from(
      '.hero-bar',
      {
        scaleX: 0,
        duration: 0.6,
      },
      '-=0.35'
    )
    .from(
      '.hero-fade',
      {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
      },
      '-=0.35'
    )
    .from(
      '.hero-tile',
      {
        y: 20,
        scale: 0.85,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
      },
      '-=0.4'
    )
    .from(
      '.hero-blob-wrap',
      {
        scale: 0.94,
        opacity: 0,
        duration: 0.85,
      },
      '-=0.6'
    )
    .to(
      '.hero-curtain',
      {
        xPercent: 105,
        duration: 0.85,
        ease: 'power3.inOut',
      },
      '-=0.7'
    );

  if (isDesktop && heroRef.value && blobWrapRef.value && textWrapRef.value) {
    gsap.to(blobWrapRef.value, {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.value,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to(textWrapRef.value, {
      y: -36,
      opacity: 0.2,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.value,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to('.hero-tile', {
      x: (i: number) => (i - 1.5) * -22,
      opacity: 0,
      scale: 0.8,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.value,
        start: 'top top',
        end: 'bottom 35%',
        scrub: true,
      },
    });
  }
});
</script>

<template>
  <section
    id="about"
    ref="heroRef"
    tabindex="-1"
    aria-labelledby="about-heading"
    class="scroll-mt-20 relative overflow-hidden py-14 lg:py-24 focus:outline-none"
  >
    <!-- Mosaic dissolve overlay on first load -->
    <div
      v-if="showMosaic"
      class="absolute inset-0 z-30 grid grid-cols-6 md:grid-cols-8 pointer-events-none"
      aria-hidden="true"
    >
      <div
        v-for="(color, idx) in mosaicCells"
        :key="idx"
        class="hero-mosaic-cell w-full h-full"
        :class="color"
      ></div>
    </div>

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
        <div ref="textWrapRef" class="lg:col-span-6">
          <div class="relative">
            <span
              v-if="showCaret"
              class="hero-caret absolute -left-3 top-1 font-heading text-4xl md:text-5xl text-gold pointer-events-none"
              aria-hidden="true"
            >|</span>
            <h1
              id="about-heading"
              class="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-tight"
            >
              <span class="block overflow-hidden">
                <span class="hero-line-inner inline-block">Craving real</span>
              </span>
              <span class="block overflow-hidden">
                <span class="hero-line-inner inline-block gold-shimmer-text italic">biryani?</span>
              </span>
            </h1>
          </div>

          <div class="hero-bar heading-bar w-16 h-1 bg-gold mt-5 mb-6 rounded-full" aria-hidden="true"></div>

          <p class="hero-fade text-base md:text-lg text-charcoal/85 font-light leading-relaxed max-w-xl">
            Dindigul-style biryani made with seeraga samba rice and hand-ground spices, the way it has been served for generations.
          </p>

          <!-- 4 Glossy Dish Tiles -->
          <div class="mt-7 flex items-center space-x-3 md:space-x-4" aria-hidden="true">
            <div
              v-for="tile in dishTiles"
              :key="tile.label"
              class="hero-tile w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-cream via-white to-gold/25 border border-gold/40 shadow-md flex items-center justify-center text-maroon"
              :title="tile.label"
            >
              <svg v-if="tile.icon === 'pot'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M5 11h14v5a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5v-5Z" />
                <path d="M4 11h16M9 7c0-1.5 1.5-2 1.5-3.5M14 7c0-1.5 1.5-2 1.5-3.5" stroke-linecap="round" />
              </svg>
              <svg v-else-if="tile.icon === 'chicken'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M15 4a5 5 0 0 1 4 8l-5 5a4 4 0 0 1-6-5l5-5a5 5 0 0 1 2-3Z" />
                <path d="M6 16l-2 2M8 18l-2 2" stroke-linecap="round" />
              </svg>
              <svg v-else-if="tile.icon === 'egg'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 3c4 0 7 6.5 7 11a7 7 0 1 1-14 0c0-4.5 3-11 7-11Z" />
              </svg>
              <svg v-else class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 3v18M5 8l14 8M19 8L5 16" stroke-linecap="round" />
              </svg>
            </div>
          </div>

          <!-- Decorative non-clickable social icons (magnetic on laptop) & scroll indicator -->
          <div class="hero-fade mt-8 flex items-center space-x-6 text-maroon/75" aria-hidden="true">
            <div class="flex items-center space-x-4">
              <span
                class="inline-flex transition-transform duration-200 ease-out"
                @pointermove="onMagneticMove"
                @pointerleave="onMagneticLeave"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </span>
              <span
                class="inline-flex transition-transform duration-200 ease-out"
                @pointermove="onMagneticMove"
                @pointerleave="onMagneticLeave"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              <span
                class="inline-flex transition-transform duration-200 ease-out"
                @pointermove="onMagneticMove"
                @pointerleave="onMagneticLeave"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </span>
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
        <div ref="blobWrapRef" class="lg:col-span-6">
          <div class="relative lg:-mr-24 xl:-mr-32">
            <div
              class="hero-blob-wrap hero-blob hero-blob-animate curtain-wrap shadow-xl bg-cream aspect-[4/3] lg:aspect-[5/4]"
              :style="tiltStyle"
              @pointermove="onPointerMove"
              @pointerleave="onPointerLeave"
            >
              <div class="hero-curtain curtain-overlay" aria-hidden="true"></div>
              <div class="ken-burns w-full h-full">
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
    </div>
  </section>
</template>
