import { ref, onMounted, onBeforeUnmount } from 'vue';

export function useParallax() {
  const heroOffset = ref(0);
  const storyOffset = ref(0);

  let rafId: number | null = null;
  let isDisabled = false;

  function update() {
    rafId = null;
    if (isDisabled) return;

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
        heroOffset.value = Math.round(window.scrollY * 0.1 * 10) / 10;
      }
    }

    const storyEl = document.getElementById('story');
    if (storyEl) {
      const rect = storyEl.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const centerOffset = rect.top - window.innerHeight * 0.35;
        storyOffset.value = Math.max(-28, Math.min(28, Math.round(centerOffset * -0.08 * 10) / 10));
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
    heroOffset,
    storyOffset,
  };
}
