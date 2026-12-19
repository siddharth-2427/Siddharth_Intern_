<script setup lang="ts">
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue';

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

const wordmarkChars = 'THALAPAKATTI'.split('');
const { scrollToTarget } = useSmoothScroll();

const menuOpen = ref(false);
const hasShadow = ref(false);
const headerHidden = ref(false);
const hasFocusInside = ref(false);
const activeSection = ref('about');

const headerRef = ref<HTMLElement | null>(null);
const toggleBtnRef = ref<HTMLButtonElement | null>(null);
const progressBarRef = ref<HTMLDivElement | null>(null);
const navContainerRef = ref<HTMLElement | null>(null);
const indicatorRef = ref<HTMLSpanElement | null>(null);

let lastScrollY = 0;

function updateIndicator() {
  const container = navContainerRef.value;
  const indicator = indicatorRef.value;
  if (!container || !indicator) return;

  const activeEl = container.querySelector<HTMLElement>(`[data-nav-id="${activeSection.value}"]`);
  if (!activeEl) return;

  const cRect = container.getBoundingClientRect();
  const aRect = activeEl.getBoundingClientRect();
  const x = aRect.left - cRect.left;
  const scaleX = aRect.width / 100;
  indicator.style.transform = `translateX(${x}px) scaleX(${scaleX})`;
  indicator.style.opacity = '1';
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
  if (menuOpen.value) headerHidden.value = false;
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
  scrollToTarget(id);
}

function onScroll() {
  const currentY = window.scrollY;
  hasShadow.value = currentY > 20;

  if (currentY > 120 && currentY > lastScrollY && !menuOpen.value && !hasFocusInside.value) {
    headerHidden.value = true;
  } else if (currentY < lastScrollY || currentY <= 120) {
    headerHidden.value = false;
  }
  lastScrollY = currentY;
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu(true);
  }
}

useGsapContext(({ gsap, ScrollTrigger, isReduced }) => {
  if (progressBarRef.value) {
    if (isReduced) {
      progressBarRef.value.style.transform = 'scaleX(0)';
    } else {
      gsap.fromTo(
        progressBarRef.value,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }
  }

  if (!isReduced && headerRef.value) {
    const tl = gsap.timeline();
    tl.from('.wordmark-char', {
      yPercent: 110,
      opacity: 0,
      duration: 0.55,
      stagger: 0.03,
      ease: 'power3.out',
    }).from(
      '.desktop-nav-item',
      {
        y: -10,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
      },
      '-=0.25'
    );
  }

  const sections = document.querySelectorAll<HTMLElement>('main section[id]');
  sections.forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 45%',
      end: 'bottom 45%',
      onEnter: () => {
        activeSection.value = sec.id;
        nextTick(updateIndicator);
      },
      onEnterBack: () => {
        activeSection.value = sec.id;
        nextTick(updateIndicator);
      },
    });
  });

  nextTick(updateIndicator);
});

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', updateIndicator, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('keydown', onKeyDown);
  window.removeEventListener('resize', updateIndicator);
});
</script>

<template>
  <header
    id="site-header"
    ref="headerRef"
    class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm transition-all duration-300"
    :class="[
      { 'shadow-md': hasShadow },
      headerHidden ? '-translate-y-full' : 'translate-y-0',
    ]"
    @focusin="hasFocusInside = true; headerHidden = false"
    @focusout="hasFocusInside = false"
  >
    <!-- Top Gold Scroll-Progress Bar -->
    <div
      ref="progressBarRef"
      class="fixed top-0 left-0 right-0 h-[3px] bg-gold origin-left z-[60] pointer-events-none"
      style="transform: scaleX(0)"
      aria-hidden="true"
    ></div>

    <div
      class="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between transition-all duration-300"
      :class="hasShadow ? 'h-14 md:h-16' : 'h-16 md:h-20'"
    >
      <!-- Wordmark -->
      <a
        href="#about"
        class="font-heading text-xl md:text-2xl font-bold tracking-wider text-maroon py-2 overflow-hidden inline-flex"
        aria-label="THALAPAKATTI"
        @click.prevent="handleNavClick('about')"
      >
        <span
          v-for="(ch, idx) in wordmarkChars"
          :key="idx"
          class="wordmark-char inline-block"
          aria-hidden="true"
        >{{ ch }}</span>
      </a>

      <!-- Desktop Navigation (lg:) with shared sliding gold underline -->
      <nav
        ref="navContainerRef"
        aria-label="Main"
        class="relative hidden lg:flex items-center space-x-7 text-sm font-medium text-charcoal"
      >
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          :data-nav-id="link.id"
          class="desktop-nav-item hover:text-maroon transition-colors py-2"
          :class="{ 'text-maroon': activeSection === link.id }"
          :aria-current="activeSection === link.id ? 'location' : undefined"
          @click.prevent="handleNavClick(link.id)"
        >
          {{ link.label }}
        </a>
        <span
          ref="indicatorRef"
          class="pointer-events-none absolute bottom-1 left-0 h-[2px] w-[100px] bg-gold origin-left transition-transform duration-300 ease-out opacity-0"
          aria-hidden="true"
        ></span>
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

    <!-- Mobile Slide-Down Menu -->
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
