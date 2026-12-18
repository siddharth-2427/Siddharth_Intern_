import { onMounted, onBeforeUnmount } from 'vue';

function animateCountUp(el: HTMLElement) {
  const target = Number(el.getAttribute('data-target') || '1957');
  const start = Number(el.getAttribute('data-start') || '1900');
  const duration = 1400;
  const startTime = performance.now();

  function tick(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = String(current);
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

export function useReveal(selector = '[data-reveal], .reveal, .reveal-left, .reveal-right, .reveal-scale, .quote-border') {
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    elements.forEach((el) => {
      const delay = el.getAttribute('data-delay');
      if (delay) {
        el.style.transitionDelay = `${delay}ms`;
      }
      if (el.getAttribute('data-reveal') === 'split-text') {
        const chars = el.querySelectorAll<HTMLElement>('.split-char');
        chars.forEach((ch, idx) => {
          ch.style.transitionDelay = `${idx * 30}ms`;
        });
      }
    });

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.add('visible');
            if (target.getAttribute('data-reveal') === 'count-up') {
              animateCountUp(target);
            }
            observer?.unobserve(target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer?.observe(el));
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
  });
}
