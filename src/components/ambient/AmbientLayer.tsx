import { useEffect, useRef } from 'react';
import { useFinePointer, useReducedMotionPref } from '../../hooks/useMediaQuery';

/**
 * Site-wide atmosphere: slow drifting red light, a faint grid, film grain and a
 * soft spotlight that follows the pointer (desktop only). Pure CSS plus one rAF.
 */
export function AmbientLayer() {
  const spot = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (!fine || reduced) return;
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 3;
    let cx = tx;
    let cy = ty;
    // The loop runs only while the light is catching up with the pointer.
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (spot.current) spot.current.style.transform = `translate3d(${cx - 400}px, ${cy - 400}px, 0)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
    };
  }, [fine, reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="absolute -left-1/4 -top-1/4 h-[80vh] w-[80vw] animate-drift rounded-full bg-[radial-gradient(closest-side,rgb(139_0_0/0.28),transparent)] will-change-transform" />
      <div className="absolute -bottom-1/4 -right-1/4 h-[70vh] w-[70vw] animate-drift rounded-full bg-[radial-gradient(closest-side,rgb(229_9_20/0.12),transparent)] will-change-transform [animation-delay:-9s]" />
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)] opacity-60" />
      {fine && !reduced && (
        <div
          ref={spot}
          className="absolute left-0 top-0 h-[800px] w-[800px] rounded-full bg-[radial-gradient(closest-side,rgb(229_9_20/0.09),transparent)] will-change-transform"
        />
      )}
      <div className="grain" />
    </div>
  );
}
