import { onMounted, onBeforeUnmount } from 'vue';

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
    });

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer?.unobserve(entry.target);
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
