import { ref, onMounted, onBeforeUnmount } from 'vue';

export function useTilt(maxDeg = 6) {
  const tiltStyle = ref<Record<string, string>>({});
  let isEnabled = false;

  onMounted(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    isEnabled = !reduced && !coarse && window.innerWidth >= 768;
  });

  function onPointerMove(e: PointerEvent) {
    if (!isEnabled) return;
    const el = e.currentTarget as HTMLElement | null;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * maxDeg * 2).toFixed(2);
    const rotateY = (x * maxDeg * 2).toFixed(2);
    tiltStyle.value = {
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      transition: 'transform 120ms ease-out',
    };
  }

  function onPointerLeave() {
    if (!isEnabled) return;
    tiltStyle.value = {
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
      transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
    };
  }

  onBeforeUnmount(() => {
    tiltStyle.value = {};
  });

  return {
    tiltStyle,
    onPointerMove,
    onPointerLeave,
  };
}
