import { useEffect, type RefObject } from 'react';
import { createTimeline, stagger } from 'animejs';

export function useInvitationMotion(root: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    if (!enabled || !root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const elements = root.current.querySelectorAll<HTMLElement>('[data-reveal]');
    const timeline = createTimeline({ defaults: { ease: 'outCubic' } });
    timeline
      .add(elements, { opacity: { from: 0 }, y: { from: 24 }, duration: 700, delay: stagger(85) })
      .add(root.current.querySelectorAll('.flourish'), { opacity: { from: 0 }, scale: { from: 0.92 }, duration: 800 }, '-=500');

    return () => {
      timeline.revert();
    };
  }, [enabled, root]);
}
