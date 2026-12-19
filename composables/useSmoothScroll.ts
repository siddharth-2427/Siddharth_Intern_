import { onMounted, onBeforeUnmount } from 'vue';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let sharedLenis: Lenis | null = null;

export function useSmoothScroll() {
  let tickerFn: ((time: number) => void) | null = null;
  let mediaQuery: MediaQueryList | null = null;

  function shouldDisable(): boolean {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    return reduced || coarse || window.innerWidth < 768;
  }

  function initLenis() {
    if (sharedLenis || shouldDisable()) return;

    sharedLenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    sharedLenis.on('scroll', ScrollTrigger.update);

    tickerFn = (time: number) => {
      sharedLenis?.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
  }

  function destroyLenis() {
    if (tickerFn) {
      gsap.ticker.remove(tickerFn);
      tickerFn = null;
    }
    if (sharedLenis) {
      sharedLenis.destroy();
      sharedLenis = null;
    }
  }

  function onMotionChange() {
    if (shouldDisable()) {
      destroyLenis();
    } else {
      initLenis();
    }
  }

  function scrollToTarget(id: string) {
    const target = document.getElementById(id);
    if (!target) return;

    if (sharedLenis) {
      sharedLenis.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }

    window.setTimeout(() => {
      target.focus({ preventScroll: true });
    }, 350);
  }

  onMounted(() => {
    initLenis();
    mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', onMotionChange);
    window.addEventListener('resize', onMotionChange, { passive: true });
  });

  onBeforeUnmount(() => {
    mediaQuery?.removeEventListener('change', onMotionChange);
    window.removeEventListener('resize', onMotionChange);
    destroyLenis();
  });

  return {
    scrollToTarget,
  };
}
