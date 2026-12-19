import type { Ref } from 'vue';
import gsap from 'gsap';

export function useScene(
  sectionRef: Ref<HTMLElement | null>,
  buildTimeline: (tl: gsap.core.Timeline, el: HTMLElement) => void
) {
  useGsapContext(({ gsap: g, isReduced, isDesktop }) => {
    const el = sectionRef.value;
    if (!el || isReduced || !isDesktop) return;

    const tl = g.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
      },
    });

    buildTimeline(tl, el);
  });
}
