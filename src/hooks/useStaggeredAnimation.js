import { useMemo } from 'react';
import { useScrollAnimation } from './useScrollAnimation';

/**
 * Hook for staggered reveal of a list/grid of items.
 *
 * Returns { ref, isVisible, itemStyles }:
 * - `ref` — attach to the container element
 * - `isVisible` — true once the container has scrolled into view
 * - `itemStyles` — array of inline style objects, one per item, each with an
 *   increasing `transitionDelay` so children fade in one after another
 *
 * Usage:
 *   const { ref, isVisible, itemStyles } = useStaggeredAnimation({ count: items.length });
 *   <section ref={ref} className={`grid animate-stagger ${isVisible ? 'visible' : ''}`}>
 *     {items.map((item, i) => (
 *       <div key={i} className="animate-fade-up" style={itemStyles[i]}>
 */
export function useStaggeredAnimation({
  count = 0,
  delay = 0.12,
  ...options
} = {}) {
  const [ref, isVisible] = useScrollAnimation(options);

  const itemStyles = useMemo(
    () =>
      Array.from({ length: Math.max(count, 0) }, (_, i) => ({
        transitionDelay: `${i * delay}s`,
        transitionDuration: '0.7s',
        transitionProperty: 'opacity, transform',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
      })),
    [count, delay]
  );

  return { ref, isVisible, itemStyles };
}
