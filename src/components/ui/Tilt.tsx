import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import type { ReactNode, PointerEvent } from 'react';
import { useFinePointer, useReducedMotionPref } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/cn';

/** Subtle 3D tilt with a light that follows the pointer. */
export function Tilt({ children, className, max = 8, glare = true }: { children: ReactNode; className?: string; max?: number; glare?: boolean }) {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const on = fine && !reduced;
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 160, damping: 18 });
  const sy = useSpring(py, { stiffness: 160, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const light = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgb(229 9 20 / 0.18), transparent 55%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!on) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={on ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={cn('relative will-change-transform [transform-style:preserve-3d]', className)}
    >
      {children}
      {on && glare && <motion.div aria-hidden="true" style={{ background: light }} className="pointer-events-none absolute inset-0 rounded-[inherit]" />}
    </motion.div>
  );
}
