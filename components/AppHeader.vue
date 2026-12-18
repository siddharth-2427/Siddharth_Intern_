<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';

interface NavLink {
  label: string;
  id: string;
}

const navLinks: NavLink[] = [
  { label: 'About', id: 'about' },
  { label: 'Our Food', id: 'our-food' },
  { label: 'Our Story', id: 'story' },
  { label: 'Signature Dishes', id: 'signature-dishes' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Find Us', id: 'find-us' },
];

const { scrollProgress } = useParallax();

const menuOpen = ref(false);
const hasShadow = ref(false);
const activeSection = ref('about');
const toggleBtnRef = ref<HTMLButtonElement | null>(null);

let navObserver: IntersectionObserver | null = null;

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenu(returnFocus = false) {
  menuOpen.value = false;
  if (returnFocus) {
    toggleBtnRef.value?.focus();
  }
}

function handleNavClick(id: string, isMobile = false) {
  if (isMobile) {
    closeMenu(false);
  }
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      target.focus({ preventScroll: true });
    }, 350);
  }
}

function onScroll() {
  hasShadow.value = window.scrollY > 20;
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu(true);
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  onScroll();

  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) activeSection.value = id;
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((section) => navObserver?.observe(section));
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('keydown', onKeyDown);
  navObserver?.disconnect();
  navObserver = null;
});
</script>

<template>
  <header
    id="site-header"
    class="header-enter sticky top-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow duration-300"
    :class="{ 'shadow-md': hasShadow }"
  >
    <!-- Top Gold Scroll-Progress Bar -->
    <div
      class="fixed top-0 left-0 right-0 h-[3px] bg-gold origin-left z-[60] pointer-events-none"
      :style="{ transform: `scaleX(${scrollProgress})` }"
      aria-hidden="true"
    ></div>

    <div
      class="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between transition-all duration-300"
      :class="hasShadow ? 'h-14 md:h-16' : 'h-16 md:h-20'"
    >
      <!-- Wordmark with single soft gold shimmer on load -->
      <a
        href="#about"
        class="wordmark-shimmer font-heading text-xl md:text-2xl font-bold tracking-wider text-maroon py-2"
        @click.prevent="handleNavClick('about')"
      >
        THALAPAKATTI
      </a>

      <!-- Desktop Navigation (lg:) -->
      <nav aria-label="Main" class="hidden lg:flex items-center space-x-7 text-sm font-medium text-charcoal">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          class="nav-link hover:text-maroon transition-colors py-2"
          :class="{ active: activeSection === link.id }"
          :aria-current="activeSection === link.id ? 'location' : undefined"
          @click.prevent="handleNavClick(link.id)"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- Mobile Hamburger Button (morphs into X) -->
      <button
        ref="toggleBtnRef"
        type="button"
        class="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2 text-maroon"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        @click="toggleMenu"
      >
        <span class="relative w-6 h-5 flex flex-col justify-between" aria-hidden="true">
          <span
            class="block h-0.5 w-6 bg-current rounded-full transition-transform duration-250 origin-center"
            :class="menuOpen ? 'translate-y-[9px] rotate-45' : ''"
          ></span>
          <span
            class="block h-0.5 w-6 bg-current rounded-full transition-opacity duration-200"
            :class="menuOpen ? 'opacity-0' : 'opacity-100'"
          ></span>
          <span
            class="block h-0.5 w-6 bg-current rounded-full transition-transform duration-250 origin-center"
            :class="menuOpen ? '-translate-y-[9px] -rotate-45' : ''"
          ></span>
        </span>
      </button>
    </div>

    <!-- Mobile Slide-Down Menu (removed from tab order when closed) -->
    <nav
      id="mobile-menu"
      aria-label="Mobile"
      :aria-hidden="!menuOpen"
      class="mobile-menu lg:hidden bg-white border-t border-cream"
      :class="{ open: menuOpen }"
    >
      <div class="max-w-6xl mx-auto px-4 py-3 flex flex-col space-y-1 text-base font-medium text-charcoal">
        <a
          v-for="(link, idx) in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          :tabindex="menuOpen ? 0 : -1"
          :aria-current="activeSection === link.id ? 'location' : undefined"
          class="min-h-[44px] flex items-center border-b border-cream/80 last:border-b-0 hover:text-maroon transition-all duration-250"
          :style="{ transitionDelay: menuOpen ? `${idx * 60}ms` : '0ms' }"
          :class="menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'"
          @click.prevent="handleNavClick(link.id, true)"
        >
          {{ link.label }}
        </a>
      </div>
    </nav>
  </header>
</template>
