import { useEffect, useRef, useState } from 'react';

/**
 * Bi-directional Intersection Observer reveal hook.
 * Animates elements smoothly when scrolling both DOWN and UP,
 * while respecting prefers-reduced-motion.
 */
export function useReveal(options = {}) {
  const { threshold = 0.12, rootMargin = '0px 0px -36px 0px', once = false } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [exitDirection, setExitDirection] = useState('down'); // 'down' | 'up'

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            // Track whether the element exited above or below the viewport
            const rect = entry.boundingClientRect;
            setExitDirection(rect.top < 0 ? 'up' : 'down');
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible, exitDirection };
}
