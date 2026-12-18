<script setup lang="ts">
const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Our Food', id: 'our-food' },
  { label: 'Our Story', id: 'story' },
  { label: 'Signature Dishes', id: 'signature-dishes' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Find Us', id: 'find-us' },
];

// Footer texture. Change the file name here if yours is different.
const FOOTER_IMAGE = 'images/footer-bg.jpg';

const asset = useAssetUrl();

// If the image file is missing, hide it and keep the maroon background.
function hideOnError(event: Event) {
  (event.target as HTMLImageElement).style.display = 'none';
}
</script>

<template>
  <footer class="relative bg-maroondark text-white overflow-hidden focus-on-dark">
    <!-- Background: solid maroon, spice texture, then a readable gradient on top -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div class="absolute inset-0 bg-maroondark"></div>
      <img
        :src="asset(FOOTER_IMAGE)"
        alt=""
        loading="lazy"
        decoding="async"
        class="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        @error="hideOnError"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-maroondark/90 via-maroondark/60 to-maroondark/35"
      ></div>
    </div>

    <div class="relative max-w-6xl mx-auto px-4 md:px-8 py-12 lg:py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-center lg:text-left">
        <!-- Column 1: Logo & Tagline -->
        <div class="lg:col-span-4 reveal">
          <p class="font-heading text-2xl font-bold tracking-wider text-gold">THALAPAKATTI</p>
          <p class="mt-2 text-sm text-white/85 font-light">
            Dindigul-style seeraga samba biryani, cooked with tradition since 1957.
          </p>
        </div>

        <!-- Column 2: Contact -->
        <div
          class="lg:col-span-4 reveal text-sm text-white/85 font-light space-y-1.5"
          style="transition-delay: 100ms"
        >
          <p class="text-xs uppercase tracking-widest text-gold font-medium mb-2">
            Contact (Sample Details)
          </p>
          <p>No. 00, Sample Street, Chennai 600 000</p>
          <p>+91 00000 00000</p>
          <p>hello@example.com</p>
        </div>

        <!-- Column 3: Menu Links + Decorative Social Icons -->
        <div
          class="lg:col-span-4 reveal flex flex-col items-center lg:items-end justify-between space-y-6"
          style="transition-delay: 200ms"
        >
          <nav
            aria-label="Footer"
            class="flex flex-wrap justify-center lg:justify-end gap-x-5 gap-y-2 text-sm text-white/90"
          >
            <a
              v-for="link in navLinks"
              :key="link.id"
              :href="`#${link.id}`"
              class="relative py-1 transition-colors hover:text-gold focus-visible:text-gold
                     after:absolute after:left-0 after:bottom-0 after:h-px after:w-full
                     after:origin-left after:scale-x-0 after:bg-gold
                     after:transition-transform after:duration-300
                     hover:after:scale-x-100 focus-visible:after:scale-x-100
                     motion-reduce:after:transition-none"
            >
              {{ link.label }}
            </a>
          </nav>

          <!-- Decorative non-clickable social icons -->
          <div class="flex items-center space-x-4 text-white/80" aria-hidden="true">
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
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-white/15 text-center text-xs text-white/75">
        © 2026 Thalapakatti. All rights reserved.
      </div>
    </div>
  </footer>
</template>