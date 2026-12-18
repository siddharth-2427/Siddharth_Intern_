import { ref, onMounted, onBeforeUnmount } from 'vue';

export function useScrollProgress() {
  const scrollProgress = ref(0);
  let rafId: number | null = null;

  function update() {
    rafId = null;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.value = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
  }

  function onScroll() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(update);
    }
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

  return { scrollProgress };
}
