import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useTransform, type MotionValue } from 'motion/react';
import { useEffect, useId, useRef, useState } from 'react';
import { techCategories, type Level, type Tech } from '../content/skills';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useMediaQuery, useReducedMotionPref } from '../hooks/useMediaQuery';
import { cn } from '../lib/cn';

const ease = [0.16, 1, 0.3, 1] as const;

const levelStyle: Record<Level, { dot: string; label: string }> = {
  'Hands-on': { dot: 'bg-crimson shadow-[0_0_10px_#e50914]', label: 'Hands-on: built, ran or tested on real data' },
  'Worked with': { dot: 'border-2 border-crimson', label: 'Worked with' },
  Concepts: { dot: 'border border-white/60', label: 'Know the concepts' },
  Studied: { dot: 'border border-dashed border-white/50', label: 'Studied, not yet used on a project' },
};

export function TechUniverse() {
  const [cat, setCat] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  const reduced = useReducedMotionPref();
  const small = useMediaQuery('(max-width: 639px)');
  const tabsId = useId();
  const category = techCategories[cat];
  const shown: Tech = category.items[focus ?? 0];
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(560);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const radius = size * 0.375; // matches the r=225 ring in the 600-unit SVG
  const paused = focus !== null || reduced;
  // One shared angle drives every item, so labels stay upright and in phase.
  const rot = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (!paused) rot.set(rot.get() + delta * 0.00009);
  });

  return (
    <section id="universe" aria-labelledby="universe-title" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_0_0/0.35),transparent)]" />
      <div className="container-x">
        <SectionHeading
          id="universe-title"
          index="03"
          kicker="Technology universe"
          title="The stack,"
          accent="in orbit."
          intro="Grouped by where each tool sits in a data platform. Levels are honest: hands-on means I built, ran or tested it on real data. No percentages."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Category selector */}
          <div className="lg:col-span-3">
            <div role="tablist" aria-label="Technology categories" aria-orientation="vertical" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
              {techCategories.map((c, i) => (
                <button
                  key={c.id}
                  role="tab"
                  id={`${tabsId}-tab-${i}`}
                  aria-selected={cat === i}
                  aria-controls={`${tabsId}-panel`}
                  tabIndex={cat === i ? 0 : -1}
                  onClick={() => {
                    setCat(i);
                    setFocus(null);
                  }}
                  onKeyDown={(e) => {
                    const n = techCategories.length;
                    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i - 1 + n) % n : null;
                    if (next === null) return;
                    e.preventDefault();
                    setCat(next);
                    setFocus(null);
                    document.getElementById(`${tabsId}-tab-${next}`)?.focus();
                  }}
                  className={cn(
                    'group relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors duration-300',
                    cat === i ? 'text-white' : 'text-ash hover:text-white',
                  )}
                >
                  {cat === i && <motion.span layoutId="tech-tab" className="glass-red absolute inset-0 -z-10 rounded-2xl" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                  <span className="font-mono text-[10px] text-crimson">0{i + 1}</span>
                  <span className="whitespace-nowrap font-display text-sm md:text-base">{c.label}</span>
                </button>
              ))}
            </div>
            <ul className="mt-8 hidden space-y-2 lg:block" aria-label="Legend">
              {(Object.keys(levelStyle) as Level[]).map((l) => (
                <li key={l} className="flex items-center gap-3 text-xs text-ash">
                  <span className={cn('h-2.5 w-2.5 rounded-full', levelStyle[l].dot)} />
                  {levelStyle[l].label}
                </li>
              ))}
            </ul>
          </div>

          {/* Orbit stage */}
          <div id={`${tabsId}-panel`} role="tabpanel" aria-labelledby={`${tabsId}-tab-${cat}`} className="lg:col-span-6">
            <div ref={stage} className="relative mx-auto aspect-square w-full max-w-[560px]">
              {/* Rings */}
              <svg aria-hidden="true" viewBox="-300 -300 600 600" className="absolute inset-0 h-full w-full">
                <circle r="225" fill="none" stroke="#fff" strokeOpacity=".08" />
                <circle r="225" fill="none" stroke="#e50914" strokeOpacity=".5" strokeDasharray="2 14" />
                <circle r="275" fill="none" stroke="#fff" strokeOpacity=".04" />
                <circle r="120" fill="none" stroke="#fff" strokeOpacity=".06" />
              </svg>

              {/* Core */}
              <div className="absolute left-1/2 top-1/2 z-10 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-center sm:h-44 sm:w-44">
                <div aria-hidden="true" className="absolute inset-0 animate-pulse-red rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff4d4d,#8b0000_55%,#1a0002)] shadow-[0_0_80px_-10px_#e50914]" />
                <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgb(255_255_255/0.45),transparent_40%)]" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.2 }}
                    transition={{ duration: 0.4 }}
                    className="relative px-4"
                  >
                    <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/70">Category</p>
                    <p className="mt-1 font-display text-sm font-semibold leading-tight text-white sm:text-base">{category.label}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Orbiting technologies */}
              <div className="absolute inset-0">
                <AnimatePresence mode="popLayout">
                  {category.items.map((t, i) => (
                    <OrbitItem
                      key={category.id + t.name}
                      t={t}
                      i={i}
                      n={category.items.length}
                      rot={rot}
                      radius={radius}
                      on={(focus ?? 0) === i}
                      small={small}
                      onFocusItem={setFocus}
                    />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Detail */}
          <div className="lg:col-span-3 lg:self-center">
            <p className="mb-4 text-sm leading-relaxed text-ash">{category.blurb}</p>
            <div id="tech-detail" aria-live="polite" className="glass relative min-h-[200px] overflow-hidden rounded-3xl p-6">
              <AnimatePresence mode="wait">
                <motion.div key={category.id + shown.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                  <p className="kicker">{shown.where}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">{shown.name}</h3>
                  {shown.level && (
                    <p className="mt-2 inline-flex items-center gap-2 text-xs text-white/80">
                      <span className={cn('h-2 w-2 rounded-full', levelStyle[shown.level].dot)} aria-hidden="true" />
                      {shown.level === 'Concepts' ? 'Know the concepts' : shown.level}
                    </p>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-ash">{shown.text}</p>
                </motion.div>
              </AnimatePresence>
              <span aria-hidden="true" className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-crimson/20 blur-2xl" />
            </div>
            <p className="mt-4 text-xs text-ash/70">Hover or tab through the orbit to read about each tool.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function OrbitItem({
  t,
  i,
  n,
  rot,
  radius,
  on,
  small,
  onFocusItem,
}: {
  t: Tech;
  i: number;
  n: number;
  rot: MotionValue<number>;
  radius: number;
  on: boolean;
  small: boolean;
  onFocusItem: (i: number | null) => void;
}) {
  const base = (i / n) * Math.PI * 2 - Math.PI / 2;
  const x = useTransform(rot, (r) => Math.cos(base + r) * radius);
  const y = useTransform(rot, (r) => Math.sin(base + r) * radius);
  return (
    <motion.div className="absolute left-1/2 top-1/2" style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.7, delay: i * 0.05, ease }}
        className="-translate-x-1/2 -translate-y-1/2"
      >
        <button
          type="button"
          onMouseEnter={() => onFocusItem(i)}
          onFocus={() => onFocusItem(i)}
          onClick={() => onFocusItem(i)}
          onMouseLeave={() => onFocusItem(null)}
          onBlur={() => onFocusItem(null)}
          aria-describedby="tech-detail"
          className={cn(
            'group relative flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 font-display text-xs transition-all duration-300 sm:px-4 sm:text-sm',
            on ? 'glass-red scale-110 text-white' : 'glass text-white/85 hover:text-white',
          )}
        >
          {t.level && <span className={cn('h-2 w-2 shrink-0 rounded-full', levelStyle[t.level].dot)} aria-hidden="true" />}
          {small ? (t.short ?? t.name) : t.name}
        </button>
      </motion.div>
    </motion.div>
  );
}
