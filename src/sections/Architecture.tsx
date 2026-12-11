import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play } from 'lucide-react';
import { flows, type ArchFlow, type NodeKind } from '../content/architecture';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useMediaQuery, useReducedMotionPref } from '../hooks/useMediaQuery';
import { cn } from '../lib/cn';
import { getLenis } from '../lib/smooth';
import { usePauseOffscreen } from '../hooks/usePauseOffscreen';

const kindStyle: Record<NodeKind, { ring: string; dot: string; tag: string }> = {
  source: { ring: 'border-white/25', dot: '#ffffff', tag: 'Source' },
  ingest: { ring: 'border-crimson/60', dot: '#e50914', tag: 'Ingest' },
  storage: { ring: 'border-white/20', dot: '#a1a1aa', tag: 'Storage' },
  compute: { ring: 'border-ember/70', dot: '#ff3b3b', tag: 'Compute' },
  bronze: { ring: 'border-[#b8733a]/80', dot: '#c98448', tag: 'Bronze' },
  silver: { ring: 'border-[#c7c7cf]/70', dot: '#d4d4d8', tag: 'Silver' },
  gold: { ring: 'border-[#d6b25e]/80', dot: '#e3c16f', tag: 'Gold' },
  serve: { ring: 'border-crimson', dot: '#e50914', tag: 'Serve' },
  ops: { ring: 'border-dashed border-white/30', dot: '#a1a1aa', tag: 'Ops' },
};

export function Architecture() {
  const [flowIdx, setFlowIdx] = useState(0);
  const flow = flows[flowIdx];

  return (
    <section id="architecture" aria-labelledby="arch-title" className="relative py-28 md:py-40">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              id="arch-title"
              index="04"
              kicker="Data architecture"
              title="Pipelines,"
              accent="alive."
              intro="Real systems from my work, drawn as live diagrams. Select any component to see what it does and why it is there, or press play to walk the data through."
            />
          </div>
          <div role="tablist" aria-label="Architectures" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:col-span-4 lg:mx-0 lg:flex-col lg:px-0">
            {flows.map((f, i) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={flowIdx === i}
                onClick={() => setFlowIdx(i)}
                className={cn(
                  'relative shrink-0 rounded-2xl border px-4 py-3 text-left transition-all duration-300',
                  flowIdx === i ? 'border-crimson/50 bg-crimson/10 text-white' : 'border-white/10 text-ash hover:border-white/25 hover:text-white',
                )}
              >
                <span className="block font-mono text-[10px] uppercase tracking-widest text-crimson">{f.kicker}</span>
                <span className="mt-1 block whitespace-nowrap font-display text-base">{f.title}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={flow.id}
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <FlowView flow={flow} />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function FlowView({ flow }: { flow: ArchFlow }) {
  const [sel, setSel] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  const inView = useInView(ref, { amount: 0.4 });
  const node = flow.nodes[sel];

  // Walk the main path in reading order.
  const order = useMemo(() => flow.nodes.map((_, i) => i).sort((a, b) => flow.nodes[a].col - flow.nodes[b].col || flow.nodes[a].row - flow.nodes[b].row), [flow]);

  useEffect(() => {
    if (!playing || !inView) return;
    const t = setInterval(() => {
      setSel((s) => order[(order.indexOf(s) + 1) % order.length]);
    }, 2600);
    return () => clearInterval(t);
  }, [playing, inView, order]);

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setExpanded(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      getLenis()?.start();
    };
  }, [expanded]);

  const step = (d: number) => {
    setPlaying(false);
    setSel((s) => order[(order.indexOf(s) + d + order.length) % order.length]);
  };

  const panel = (
      <div
        className={cn(
          expanded ? 'fixed inset-0 z-[80] flex flex-col overflow-auto bg-void/95 p-4 backdrop-blur-xl md:p-10' : 'relative',
        )}
        role={expanded ? 'dialog' : undefined}
        aria-modal={expanded || undefined}
        aria-label={expanded ? `${flow.title} architecture` : undefined}
      >
        <div className="glass relative overflow-hidden rounded-[2rem] p-4 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-2xl text-sm leading-relaxed text-ash md:text-base">{flow.summary}</p>
            <div className="flex items-center gap-2">
              <IconBtn label="Previous component" onClick={() => step(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </IconBtn>
              <IconBtn label={playing ? 'Pause walkthrough' : 'Play walkthrough'} onClick={() => setPlaying((p) => !p)} active={playing}>
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </IconBtn>
              <IconBtn label="Next component" onClick={() => step(1)}>
                <ChevronRight className="h-4 w-4" />
              </IconBtn>
              <IconBtn label={expanded ? 'Close expanded view' : 'Expand diagram'} onClick={() => setExpanded((e) => !e)}>
                {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </IconBtn>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="min-w-0 overflow-x-auto">
              <Diagram flow={flow} sel={sel} onSelect={(i) => { setSel(i); setPlaying(false); }} animate={!reduced} />
            </div>
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
              <div aria-live="polite" className="metal relative min-h-[200px] overflow-hidden rounded-3xl p-6">
                <AnimatePresence mode="wait">
                  <motion.div key={node.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }}>
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                      <span className="h-2 w-2 rounded-full" style={{ background: kindStyle[node.kind].dot }} />
                      {kindStyle[node.kind].tag}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">{node.label}</h3>
                    {node.sub && <p className="font-mono text-xs text-crimson">{node.sub}</p>}
                    <p className="mt-4 text-sm leading-relaxed text-white/75">{node.detail}</p>
                    {node.credit && <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-ash">Credit: {node.credit}</p>}
                  </motion.div>
                </AnimatePresence>
              </div>
              <dl className="grid grid-cols-3 gap-2 self-start lg:grid-cols-1 xl:grid-cols-3">
                {flow.facts.map((f) => (
                  <div key={f.label} className="flex flex-col-reverse rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                    <dt className="mt-1 text-[11px] leading-tight text-ash">{f.label}</dt>
                    <dd className="font-display text-lg font-semibold text-white md:text-xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
  );

  // The expanded view is portalled to <body> so no transformed ancestor traps it.
  return (
    <div ref={ref} className="mt-14">
      {expanded ? (
        <>
          <div className="glass grid min-h-[300px] place-items-center rounded-[2rem] text-sm text-ash">Diagram open in full screen</div>
          {createPortal(panel, document.body)}
        </>
      ) : (
        panel
      )}
    </div>
  );
}

function IconBtn({ children, label, onClick, active }: { children: React.ReactNode; label: string; onClick: () => void; active?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'grid h-10 w-10 place-items-center rounded-full border transition-colors',
        active ? 'border-crimson bg-crimson text-white' : 'border-white/15 text-white/80 hover:border-crimson/60 hover:text-white',
      )}
    >
      {children}
    </button>
  );
}

function Diagram({ flow, sel, onSelect, animate }: { flow: ArchFlow; sel: number; onSelect: (i: number) => void; animate: boolean }) {
  const narrow = useMediaQuery('(max-width: 767px)');
  // Grid unit sizes in SVG space.
  const U = 160;
  const V = narrow ? 150 : 130;
  const W = narrow ? flow.rows * U : flow.cols * U;
  const H = narrow ? flow.cols * V : flow.rows * V;
  const pos = (id: string) => {
    const n = flow.nodes.find((x) => x.id === id)!;
    return narrow ? { x: (n.row + 0.5) * U, y: (n.col + 0.5) * V } : { x: (n.col + 0.5) * U, y: (n.row + 0.5) * V };
  };
  const selId = flow.nodes[sel].id;

  const paths = flow.edges.map(([a, b]) => {
    const p = pos(a);
    const q = pos(b);
    const d = narrow
      ? `M${p.x} ${p.y} C ${p.x} ${(p.y + q.y) / 2}, ${q.x} ${(p.y + q.y) / 2}, ${q.x} ${q.y}`
      : `M${p.x} ${p.y} C ${(p.x + q.x) / 2} ${p.y}, ${(p.x + q.x) / 2} ${q.y}, ${q.x} ${q.y}`;
    return { id: `${flow.id}-${a}-${b}`, d, hot: a === selId || b === selId };
  });

  return (
    <div className={cn('relative mx-auto w-full', narrow ? 'max-w-sm' : '')} style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        {/* Medallion bands */}
        {flow.bands?.map((b) => {
          const color = kindStyle[b.kind].dot;
          const r = narrow
            ? { x: 0, y: b.fromCol * V, w: W, h: (b.toCol - b.fromCol + 1) * V }
            : { x: b.fromCol * U, y: 0, w: (b.toCol - b.fromCol + 1) * U, h: H };
          return (
            <g key={b.label}>
              <rect {...{ x: r.x + 4, y: r.y + 4, width: r.w - 8, height: r.h - 8 }} rx="18" fill={color} fillOpacity=".05" stroke={color} strokeOpacity=".25" strokeDasharray="3 6" />
              <text x={r.x + 16} y={r.y + 24} fill={color} fillOpacity=".7" fontSize="11" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
                {b.label.toUpperCase()}
              </text>
            </g>
          );
        })}
        {paths.map((p) => (
          <g key={p.id}>
            <path id={p.id} d={p.d} fill="none" stroke={p.hot ? '#e50914' : '#ffffff'} strokeOpacity={p.hot ? 0.9 : 0.15} strokeWidth={p.hot ? 2 : 1.2} />
            <path d={p.d} fill="none" stroke="#ff3b3b" strokeOpacity={p.hot ? 0.9 : 0.35} strokeWidth="2" className={animate ? 'dash-flow' : undefined} strokeDasharray="4 10" />
            {animate &&
              [0, 1].map((k) => (
                <circle key={k} r={p.hot ? 4 : 3} fill={p.hot ? '#fff' : '#ff3b3b'} opacity={p.hot ? 1 : 0.8}>
                  <animateMotion dur={`${2.4 + k * 0.3}s`} begin={`-${k * 1.2}s`} repeatCount="indefinite">
                    <mpath href={`#${p.id}`} />
                  </animateMotion>
                </circle>
              ))}
          </g>
        ))}
      </svg>
      {flow.nodes.map((n, i) => {
        const p = pos(n.id);
        const on = i === sel;
        return (
          <button
            key={n.id}
            type="button"
            onClick={() => onSelect(i)}
            onMouseEnter={() => onSelect(i)}
            onFocus={() => onSelect(i)}
            aria-pressed={on}
            aria-label={`${n.label}${n.sub ? `, ${n.sub}` : ''}`}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%`, width: `${(132 / W) * 100}%` }}
          >
            <span
              className={cn(
                'relative flex flex-col items-center gap-1 rounded-2xl border bg-coal/90 px-2 py-2.5 text-center backdrop-blur transition-all duration-300 md:px-3',
                kindStyle[n.kind].ring,
                on ? 'scale-105 shadow-[0_0_0_1px_#e50914,0_0_40px_-6px_#e50914]' : 'group-hover:-translate-y-0.5',
              )}
            >
              <span className="relative flex h-2.5 w-2.5">
                {on && animate && <span className="absolute inset-0 animate-ping rounded-full" style={{ background: kindStyle[n.kind].dot }} />}
                <span className="relative h-2.5 w-2.5 rounded-full" style={{ background: kindStyle[n.kind].dot }} />
              </span>
              <span className="font-display text-[11px] font-medium leading-tight text-white md:text-[13px]">{n.label}</span>
              {n.sub && <span className="hidden font-mono text-[9px] leading-tight text-ash sm:block md:text-[10px]">{n.sub}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
