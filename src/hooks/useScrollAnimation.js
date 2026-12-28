import { useEffect, useRef, useState } from 'react';

/**
 * Hook that reveals an element when it scrolls into view.
 *
 * Returns [ref, isVisible] — attach `ref` to the element and toggle an
 * animation class based on `isVisible`.
 *
 * Options:
 * - threshold     IntersectionObserver threshold (default 0.1)
 * - rootMargin    Margin around the viewport (default '0px 0px -100px 0px')
 * - once          Only animate the first time it enters (default true).
 *                 Set false to re-animate every time it enters/leaves.
 * - enabled       When false the element is visible immediately (default true)
 */
export function useScrollAnimation(options = {}) {
  const {
    threshold = 0.12,
    rootMargin = '0px 0px -60px 0px',
    once = false,
    enabled = true,
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(enabled ? false : true);
  const optionsRef = useRef({ threshold, rootMargin, once, enabled });

  useEffect(() => {
    optionsRef.current = { threshold, rootMargin, once, enabled };
  }, [threshold, rootMargin, once, enabled]);

  useEffect(() => {
    // Respect users who prefer reduced motion — show content immediately.
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!enabled || prefersReducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      {
        threshold: optionsRef.current.threshold,
        rootMargin: optionsRef.current.rootMargin,
      }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, once]);

  return [ref, isVisible];
}
