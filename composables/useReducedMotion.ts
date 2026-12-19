import { ref, onMounted, onBeforeUnmount } from 'vue';

export function useReducedMotion() {
  const isReduced = ref(false);
  let mq: MediaQueryList | null = null;

  function onChange(e: MediaQueryListEvent) {
    isReduced.value = e.matches;
  }

  onMounted(() => {
    mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    isReduced.value = mq.matches;
    mq.addEventListener('change', onChange);
  });

  onBeforeUnmount(() => {
    mq?.removeEventListener('change', onChange);
    mq = null;
  });

  return { isReduced };
}
