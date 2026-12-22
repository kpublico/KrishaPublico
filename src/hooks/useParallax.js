import { useEffect, useRef } from 'react';

/**
 * Subtle GPU-composited parallax hook using requestAnimationFrame.
 * Automatically disabled on small mobile screens and when prefers-reduced-motion is enabled.
 */
export function useParallax(speed = 0.08, maxOffset = 28) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');

    let rafId = null;

    const updateTransform = () => {
      rafId = null;
      if (motionQuery.matches || !desktopQuery.matches) {
        node.style.transform = '';
        return;
      }

      const rect = node.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const distanceFromCenter = elementCenter - viewportCenter;
      const rawOffset = distanceFromCenter * speed;
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, rawOffset));

      node.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateTransform);
      }
    };

    updateTransform();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      node.style.transform = '';
    };
  }, [speed, maxOffset]);

  return ref;
}
