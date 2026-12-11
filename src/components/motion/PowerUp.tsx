import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useRef, useState, type ReactNode, type PointerEvent } from 'react';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

const WORDS = ['KA-BOOM!', 'POW!', 'ZAP!', 'WHAM!', 'SHIP IT!', 'GOLD!'];

interface Burst {
  id: number;
  x: number;
  y: number;
  word: string;
  rot: number;
}

/**
 * Comic-book special effect: clicking anywhere inside spawns a shockwave,
 * speed lines, sparks and a sound-effect word. Purely decorative, so it never
 * blocks links or buttons inside it. Reduced motion gets a soft flash.
 */
export function PowerUp({
  children,
  className,
  words = WORDS,
  glyph,
}: {
  children: ReactNode;
  className?: string;
  /** Sound-effect words, used in turn. */
  words?: string[];
  /** Optional character the sparks are drawn as, such as + for healthcare. */
  glyph?: string;
}) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const n = useRef(0);
  const reduced = useReducedMotionPref();

  const fire = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, input, textarea')) return;
      const r = e.currentTarget.getBoundingClientRect();
      const b: Burst = {
        id: ++n.current,
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        word: words[n.current % words.length],
        rot: (Math.random() - 0.5) * 24,
      };
      setBursts((s) => [...s.slice(-3), b]);
      setTimeout(() => setBursts((s) => s.filter((x) => x.id !== b.id)), 1400);
    },
    [words],
  );

  return (
    <div className={className} onPointerDown={fire}>
      {children}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
        <AnimatePresence>
          {bursts.map((b) =>
            reduced ? (
              <motion.div key={b.id} className="absolute inset-0 bg-crimson/20" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.6 }} />
            ) : (
              <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
                {/* Screen flash */}
                <motion.div className="fixed inset-0 bg-crimson mix-blend-screen" initial={{ opacity: 0.35 }} animate={{ opacity: 0 }} transition={{ duration: 0.35 }} />
                {/* Shockwaves */}
                {[0, 1, 2].map((k) => (
                  <motion.div
                    key={k}
                    className="absolute rounded-full border-2 border-crimson shadow-[0_0_30px_#e50914]"
                    style={{ left: 0, top: 0, translateX: '-50%', translateY: '-50%' }}
                    initial={{ width: 0, height: 0, opacity: 1 }}
                    animate={{ width: 520 + k * 180, height: 520 + k * 180, opacity: 0 }}
                    transition={{ duration: 1 + k * 0.15, delay: k * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  />
                ))}
                {/* Speed lines */}
                <motion.svg
                  width="700"
                  height="700"
                  viewBox="-350 -350 700 700"
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  initial={{ scale: 0.2, opacity: 1, rotate: 0 }}
                  animate={{ scale: 1.2, opacity: 0, rotate: 12 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                  {Array.from({ length: 28 }).map((_, i) => {
                    const a = (i / 28) * Math.PI * 2;
                    const r1 = 70 + (i % 3) * 20;
                    return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * 330} y2={Math.sin(a) * 330} stroke={i % 2 ? '#fff' : '#ff2a35'} strokeWidth={i % 3 ? 2 : 4} strokeLinecap="round" />;
                  })}
                </motion.svg>
                {/* Sparks */}
                {Array.from({ length: 16 }).map((_, i) => {
                  const a = (i / 16) * Math.PI * 2 + b.id;
                  const d = 120 + (i % 4) * 45;
                  return (
                    <motion.span
                      key={i}
                      className={
                        glyph
                          ? 'absolute -translate-x-1/2 -translate-y-1/2 font-display text-2xl font-black leading-none text-white [text-shadow:0_0_12px_#ff2a35]'
                          : 'absolute h-2 w-2 rounded-full bg-white shadow-[0_0_12px_#ff2a35]'
                      }
                      initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                      animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d, opacity: 0, scale: 0.2 }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {glyph}
                    </motion.span>
                  );
                })}
                {/* Sound effect word in a comic burst */}
                <motion.div
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  initial={{ scale: 0, rotate: b.rot - 20, opacity: 1 }}
                  animate={{ scale: [0, 1.25, 1], rotate: b.rot, opacity: [1, 1, 0] }}
                  transition={{ duration: 1.2, times: [0, 0.25, 1] }}
                >
                  <svg width={Math.max(300, b.word.length * 26 + 80)} height="190" viewBox="-150 -95 300 190" preserveAspectRatio="none" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <polygon
                      points={Array.from({ length: 22 })
                        .map((_, i) => {
                          const a = (i / 22) * Math.PI * 2;
                          const r = i % 2 ? 0.62 : 1;
                          return `${Math.cos(a) * 145 * r},${Math.sin(a) * 90 * r}`;
                        })
                        .join(' ')}
                      fill="#e50914"
                      stroke="#fff"
                      strokeWidth="4"
                    />
                  </svg>
                  <span className="relative block whitespace-nowrap font-display text-3xl font-black italic md:text-4xl tracking-tight text-white [-webkit-text-stroke:2px_#050505] [paint-order:stroke]">
                    {b.word}
                  </span>
                </motion.div>
              </div>
            ),
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
