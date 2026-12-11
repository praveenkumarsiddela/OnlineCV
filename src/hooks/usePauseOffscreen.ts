import { useEffect, type RefObject } from 'react';

/**
 * Pauses every CSS and SVG (SMIL) animation inside an element while it is out
 * of view, so offscreen scenes cost nothing while the page scrolls.
 */
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>, margin = '200px') {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([e]) => {
        const on = e.isIntersecting;
        if (on) delete el.dataset.paused;
        else el.dataset.paused = '';
        el.querySelectorAll('svg').forEach((s) => (on ? s.unpauseAnimations() : s.pauseAnimations()));
      },
      { rootMargin: `${margin} 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
}
