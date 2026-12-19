import { onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function useGsapContext(
  setup: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; isReduced: boolean; isDesktop: boolean }) => void
) {
  let ctx: gsap.Context | null = null;

  onMounted(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024 && !window.matchMedia('(pointer: coarse)').matches;

    try {
      ctx = gsap.context(() => {
        setup({ gsap, ScrollTrigger, isReduced, isDesktop });
      });
    } catch {
      // Fallback: ensure no elements remain hidden if GSAP fails
      document.querySelectorAll<HTMLElement>('[data-reveal], .reveal').forEach((el) => {
        el.classList.add('visible');
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    }
  });

  onBeforeUnmount(() => {
    ctx?.revert();
    ctx = null;
  });
}
