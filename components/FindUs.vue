<script setup lang="ts">
import { ref } from 'vue';

const sectionRef = ref<HTMLElement | null>(null);

useGsapContext(({ gsap, isReduced }) => {
  if (isReduced || !sectionRef.value) return;

  gsap.from('.find-heading-line', {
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

  gsap.from('.find-bar', {
    scaleX: 0,
    duration: 0.6,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 85%',
      once: true,
    },
  });

  gsap.from('.find-card-left', {
    x: -44,
    rotation: -2,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 78%',
      once: true,
    },
  });

  gsap.from('.find-card-right', {
    x: 44,
    rotation: 2,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionRef.value,
      start: 'top 78%',
      once: true,
    },
  });

  gsap.from('.find-pin', {
    y: -16,
    scale: 0.75,
    opacity: 0,
    duration: 0.7,
    ease: 'bounce.out',
    scrollTrigger: {
      trigger: '.find-card-right',
      start: 'top 80%',
      once: true,
    },
  });
});
</script>

<template>
  <section
    id="find-us"
    ref="sectionRef"
    tabindex="-1"
    aria-labelledby="find-us-heading"
    class="scroll-mt-20 py-14 lg:py-24 bg-white focus:outline-none"
  >
    <div class="max-w-6xl mx-auto px-4 md:px-8">
      <div class="mb-10">
        <h2
          id="find-us-heading"
          class="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal overflow-hidden"
        >
          <span class="find-heading-line inline-block">Find Us</span>
        </h2>
        <div class="find-bar heading-bar w-16 h-1 bg-gold mt-4 rounded-full" aria-hidden="true"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <!-- Maroon Rounded Info Card -->
        <div class="find-card-left lg:col-span-7 bg-maroon text-white rounded-2xl p-8 md:p-10 shadow-lg flex flex-col justify-between">
          <address class="not-italic">
            <dl class="space-y-5">
              <div>
                <dt class="text-xs uppercase tracking-widest text-gold font-medium">Address</dt>
                <dd class="mt-1 text-base md:text-lg font-light">
                  No. 00, Sample Street, Chennai, Tamil Nadu 600 000
                </dd>
              </div>
              <div>
                <dt class="text-xs uppercase tracking-widest text-gold font-medium">Phone</dt>
                <dd class="mt-1 text-base md:text-lg font-light">+91 00000 00000</dd>
              </div>
              <div>
                <dt class="text-xs uppercase tracking-widest text-gold font-medium">Email</dt>
                <dd class="mt-1 text-base md:text-lg font-light">hello@example.com</dd>
              </div>
              <div>
                <dt class="text-xs uppercase tracking-widest text-gold font-medium">Opening Hours</dt>
                <dd class="mt-1 text-base md:text-lg font-light">Daily, 11:00 AM to 10:30 PM</dd>
              </div>
            </dl>
          </address>
          <p class="mt-8 pt-4 border-t border-white/15 text-xs text-white/80 italic">
            Details shown are placeholders (sample details).
          </p>
        </div>

        <!-- Decorative Cream Card -->
        <div class="find-card-right lg:col-span-5 bg-cream rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center text-center border border-gold/25">
          <div class="relative mb-5" aria-hidden="true">
            <span class="pin-ripple-1 absolute inset-0 rounded-full border-2 border-gold/50"></span>
            <span class="pin-ripple-2 absolute inset-0 rounded-full border-2 border-gold/40"></span>
            <div class="find-pin relative w-14 h-14 rounded-full bg-gold/15 text-maroon flex items-center justify-center">
              <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.25" />
              </svg>
            </div>
          </div>
          <p class="font-heading text-2xl md:text-3xl font-semibold text-maroon">
            Come hungry. Leave happy.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
