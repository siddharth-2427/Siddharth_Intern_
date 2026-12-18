import { ref, onMounted, onBeforeUnmount } from 'vue';

export function useParallax() {
  const scrollProgress = ref(0);
  const heroOffset = ref(0);
  const storyOffset = ref(0);

  let rafId: number | null = null;
  let isDisabled = false;

  function update() {
    rafId = null;
    if (isDisabled) return;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.value = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

    // Disable parallax on touch devices and screens narrower than 768px
    const isTouchOrMobile =
      window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    if (isTouchOrMobile) {
      heroOffset.value = 0;
      storyOffset.value = 0;
      return;
    }

    const heroEl = document.getElementById('about');
    if (heroEl) {
      const rect = heroEl.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        heroOffset.value = Math.round(window.scrollY * 0.05 * 10) / 10;
      }
    }

    const storyEl = document.getElementById('story');
    if (storyEl) {
      const rect = storyEl.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const centerOffset = rect.top - window.innerHeight * 0.3;
        storyOffset.value = Math.max(-20, Math.min(20, Math.round(centerOffset * -0.04 * 10) / 10));
      }
    }
  }

  function onScroll() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(update);
    }
  }

  onMounted(() => {
    isDisabled = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isDisabled) return;

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  });

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  return {
    scrollProgress,
    heroOffset,
    storyOffset,
  };
}
