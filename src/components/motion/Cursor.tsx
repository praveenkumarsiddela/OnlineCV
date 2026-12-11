import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { useFinePointer, useReducedMotionPref } from '../../hooks/useMediaQuery';

/** Dot + trailing ring cursor for fine pointers. Grows over interactive elements. */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const enabled = fine && !reduced;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });
  const [mode, setMode] = useState<'idle' | 'link' | 'view'>('idle');
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      const view = t?.closest('[data-cursor="view"]');
      const link = t?.closest('a, button, [role="button"], [role="tab"], input, textarea, label, summary');
      setMode(view ? 'view' : link ? 'link' : 'idle');
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', d);
    window.addEventListener('pointerup', u);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', d);
      window.removeEventListener('pointerup', u);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = mode === 'view' ? 88 : mode === 'link' ? 54 : 34;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: rx, y: ry }}
        animate={{ width: size, height: size, scale: down ? 0.85 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-crimson/70 mix-blend-screen"
      >
        <motion.span
          animate={{ opacity: mode === 'view' ? 1 : 0 }}
          className="absolute inset-0 grid place-items-center font-mono text-[10px] tracking-[0.2em] text-white"
        >
          VIEW
        </motion.span>
      </motion.div>
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson shadow-[0_0_10px_#e50914]"
      />
    </div>
  );
}
