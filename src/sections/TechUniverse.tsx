import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { techCategories, type Level, type Tech } from '../content/skills';
import { SectionHeading } from '../components/ui/SectionHeading';
import { useMediaQuery, useReducedMotionPref } from '../hooks/useMediaQuery';
import { cn } from '../lib/cn';
import { usePauseOffscreen } from '../hooks/usePauseOffscreen';

const levelStyle: Record<Level, { dot: string; label: string }> = {
  'Hands-on': { dot: 'bg-crimson shadow-[0_0_10px_#e50914]', label: 'Hands-on' },
  'Worked with': { dot: 'border-2 border-crimson', label: 'Worked with' },
  Concepts: { dot: 'border border-white/60', label: 'Know the concepts' },
  Studied: { dot: 'border border-dashed border-white/50', label: 'Studied' },
};

// Related tools across clusters get a faint bridge, which makes it a graph.
const BRIDGES: [string, string][] = [
  ['Snowflake', 'dbt'],
  ['dbt', 'Medallion architecture'],
  ['Databricks', 'PySpark'],
  ['Delta Lake', 'Medallion architecture'],
  ['PySpark', 'Azure Synapse'],
  ['SCD Type 2', 'Delta Lake'],
  ['Azure Data Factory', 'Key Vault'],
  ['Apache Spark', 'PySpark'],
  ['SQL', 'Snowflake'],
  ['SQL', 'SQL Server'],
  ['Claude Code', 'GitLab'],
  ['MCP connectors', 'Azure DevOps & Git'],
  ['Python', 'AWS Lambda'],
  ['Tableau', 'Serverless SQL'],
  ['Data modeling', 'Dimensional modeling'],
];

const W = 1400;
const H = 920;
const CX = W / 2;
const CY = H / 2;

interface Node {
  tech: Tech;
  cat: number;
  x: number;
  y: number;
}

function useGalaxy() {
  return useMemo(() => {
    const n = techCategories.length;
    const hubs = techCategories.map((_, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2 + 0.2;
      return { cat: i, x: CX + Math.cos(a) * 470, y: CY + Math.sin(a) * 300, a };
    });
    const nodes: Node[] = [];
    techCategories.forEach((c, i) => {
      const h = hubs[i];
      const k = c.items.length;
      c.items.forEach((t, j) => {
        // Fan the satellites outward, away from the core.
        const spread = Math.PI * 1.35;
        const a = h.a - spread / 2 + (spread * (j + 0.5)) / k;
        const r = j % 2 ? 128 : 104;
        let dx = Math.cos(a) * r;
        const dy = Math.sin(a) * r * 0.9;
        // Chips are centred on their point: a star level with its hub must clear the hub's label.
        const half = ((t.short ?? t.name).length * 7 + 28) / 2;
        if (Math.abs(dy) < 40) {
          const need = c.label.length * 5.2 + 18 + half + 8;
          dx = dx >= 0 ? Math.max(dx, need) : Math.min(dx, -need);
        }
        dx = Math.min(Math.max(h.x + dx, half + 12), W - half - 12) - h.x;
        nodes.push({ tech: t, cat: i, x: h.x + dx, y: h.y + dy });
      });
    });
    const byName = new Map(nodes.map((nd) => [nd.tech.name, nd]));
    const bridges = BRIDGES.map(([a, b]) => [byName.get(a), byName.get(b)]).filter((p): p is [Node, Node] => !!p[0] && !!p[1]);
    return { hubs, nodes, bridges };
  }, []);
}

export function TechUniverse() {
  const narrow = useMediaQuery('(max-width: 899px)');
  const sectionRef = useRef<HTMLElement>(null);
  usePauseOffscreen(sectionRef);
  return (
    <section id="universe" ref={sectionRef} aria-labelledby="universe-title" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-[1000px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_0_0/0.3),transparent)]" />
      <div className="container-x">
        <SectionHeading
          id="universe-title"
          index="02"
          kicker="Technology galaxy"
          title="The stack,"
          accent="as a galaxy."
          intro="Every tool I use, in one map: eight clusters around the work, with bridges where tools meet in a real pipeline. Hover or tap a star to read how I use it."
        />
        {narrow ? <GalaxyList /> : <Galaxy />}
      </div>
    </section>
  );
}

function Legend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legend">
      {(Object.keys(levelStyle) as Level[])
        .filter((l) => l !== 'Studied')
        .map((l) => (
          <li key={l} className="flex items-center gap-2 text-xs text-ash">
            <span className={cn('h-2.5 w-2.5 rounded-full', levelStyle[l].dot)} />
            {levelStyle[l].label}
          </li>
        ))}
      <li className="flex items-center gap-2 text-xs text-ash">
        <span className="h-2.5 w-2.5 rounded-full bg-white/70" /> Tool I use
      </li>
    </ul>
  );
}

function Detail({ t }: { t: Tech | null }) {
  return (
    <div aria-live="polite" className="glass min-h-[150px] rounded-3xl p-5">
      <AnimatePresence mode="wait">
        {t ? (
          <motion.div key={t.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
            <p className="kicker">{t.where}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">{t.name}</h3>
            {t.level && (
              <p className="mt-1 inline-flex items-center gap-2 text-xs text-white/80">
                <span className={cn('h-2 w-2 rounded-full', levelStyle[t.level].dot)} aria-hidden="true" />
                {levelStyle[t.level].label}
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-ash">{t.text}</p>
          </motion.div>
        ) : (
          <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm leading-relaxed text-ash">
            Hover or tab to any star to see where I used it and how.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Galaxy() {
  const { hubs, nodes, bridges } = useGalaxy();
  const reduced = useReducedMotionPref();
  const [hover, setHover] = useState<Node | null>(null);
  const [cat, setCat] = useState<number | null>(null);
  const focusCat = hover?.cat ?? cat;
  const isLinked = (nd: Node) => !!hover && bridges.some(([a, b]) => (a === hover && b === nd) || (b === hover && a === nd));

  return (
    <div className="mt-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-2" aria-label="Clusters">
          {techCategories.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                onMouseEnter={() => setCat(i)}
                onMouseLeave={() => setCat(null)}
                onFocus={() => setCat(i)}
                onBlur={() => setCat(null)}
                className={cn(
                  'rounded-full border px-3 py-1.5 font-display text-xs transition-colors',
                  focusCat === i ? 'border-crimson bg-crimson/15 text-white' : 'border-white/10 text-ash hover:text-white',
                )}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
        <Legend />
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(ellipse_at_center,#140204,#050505_70%)]" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="g-core">
              <stop offset="0" stopColor="#ff4d4d" />
              <stop offset=".45" stopColor="#8b0000" />
              <stop offset="1" stopColor="#8b0000" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="g-hub">
              <stop offset="0" stopColor="#e50914" stopOpacity=".45" />
              <stop offset="1" stopColor="#e50914" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Star field */}
          {Array.from({ length: 140 }).map((_, i) => (
            <circle
              key={i}
              cx={(i * 397) % W}
              cy={(i * 211) % H}
              r={i % 7 === 0 ? 1.6 : 0.9}
              fill="#fff"
              opacity={0.15 + (i % 5) * 0.08}
              style={reduced ? undefined : { animation: `g-tw ${2 + (i % 5)}s ${(i % 9) * 0.3}s ease-in-out infinite` }}
            />
          ))}
          <ellipse cx={CX} cy={CY} rx="470" ry="300" fill="none" stroke="#fff" strokeOpacity=".07" />
          <ellipse cx={CX} cy={CY} rx="300" ry="190" fill="none" stroke="#e50914" strokeOpacity=".18" strokeDasharray="2 10" />
          {/* Core to hub spokes, with data travelling out */}
          {hubs.map((h) => (
            <g key={h.cat} opacity={focusCat === null || focusCat === h.cat ? 1 : 0.25} style={{ transition: 'opacity .4s' }}>
              <path id={`spoke-${h.cat}`} d={`M${CX} ${CY} L${h.x} ${h.y}`} stroke="#e50914" strokeOpacity=".45" strokeWidth="1.2" className={reduced ? undefined : 'dash-flow'} />
              {!reduced && (
                <circle r="3" fill="#fff">
                  <animateMotion dur={`${3 + (h.cat % 3) * 0.6}s`} begin={`-${h.cat * 0.4}s`} repeatCount="indefinite">
                    <mpath href={`#spoke-${h.cat}`} />
                  </animateMotion>
                </circle>
              )}
              <circle cx={h.x} cy={h.y} r="70" fill="url(#g-hub)" />
            </g>
          ))}
          {nodes.map((nd, i) => {
            const h = hubs[nd.cat];
            const on = focusCat === null || focusCat === nd.cat;
            return <line key={i} x1={h.x} y1={h.y} x2={nd.x} y2={nd.y} stroke="#fff" strokeOpacity={on ? 0.22 : 0.05} style={{ transition: 'stroke-opacity .4s' }} />;
          })}
          {/* Bridges between clusters */}
          {bridges.map(([a, b], i) => {
            const hot = hover === a || hover === b;
            const mx = (a.x + b.x) / 2 + (CY - (a.y + b.y) / 2) * 0.15;
            const my = (a.y + b.y) / 2 + ((a.x + b.x) / 2 - CX) * 0.15;
            return (
              <path
                key={i}
                d={`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`}
                fill="none"
                stroke={hot ? '#ff3b3b' : '#e50914'}
                strokeOpacity={hot ? 0.95 : 0.16}
                strokeWidth={hot ? 2 : 1}
                strokeDasharray="3 6"
                className={hot && !reduced ? 'dash-flow' : undefined}
              />
            );
          })}
          <circle cx={CX} cy={CY} r="120" fill="url(#g-core)" opacity=".55" style={reduced ? undefined : { animation: 'g-pulse 4s ease-in-out infinite', transformOrigin: `${CX}px ${CY}px` }} />
          <circle cx={CX} cy={CY} r="46" fill="#0b0b0b" stroke="#e50914" strokeWidth="2" />
          <text x={CX} y={CY + 8} textAnchor="middle" fill="#fff" fontFamily="Space Grotesk Variable, sans-serif" fontSize="24" fontWeight="700">
            PS
          </text>
          <style>{`@keyframes g-tw{0%,100%{opacity:.15}50%{opacity:.8}} @keyframes g-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}`}</style>
        </svg>

        {hubs.map((h) => (
          <div
            key={h.cat}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-500"
            style={{ left: `${(h.x / W) * 100}%`, top: `${(h.y / H) * 100}%`, opacity: focusCat === null || focusCat === h.cat ? 1 : 0.3 }}
          >
            <span className="block whitespace-nowrap rounded-full border border-crimson/50 bg-void/80 px-3 py-1 font-display text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_24px_-6px_#e50914] xl:text-sm">
              {techCategories[h.cat].label}
            </span>
          </div>
        ))}

        {nodes.map((nd, i) => {
          const on = hover === nd;
          const dim = focusCat !== null && focusCat !== nd.cat && !isLinked(nd);
          return (
            <button
              key={nd.tech.name}
              type="button"
              onMouseEnter={() => setHover(nd)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(nd)}
              onBlur={() => setHover(null)}
              aria-describedby="galaxy-detail"
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(nd.x / W) * 100}%`, top: `${(nd.y / H) * 100}%`, opacity: dim ? 0.25 : 1, transition: 'opacity .4s' }}
            >
              <span
                className={cn(
                  'flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-display text-[11px] transition-colors duration-300 xl:text-xs',
                  on ? 'bg-crimson text-white shadow-[0_0_24px_#e50914]' : 'bg-void/70 text-white/85 group-hover:text-white',
                )}
                style={reduced ? undefined : { animation: `g-float ${4 + (i % 4)}s ${(i % 7) * -0.6}s ease-in-out infinite alternate` }}
              >
                <span className={cn('h-2 w-2 shrink-0 rounded-full', nd.tech.level ? levelStyle[nd.tech.level].dot : 'bg-white/70')} aria-hidden="true" />
                {nd.tech.short ?? nd.tech.name}
              </span>
            </button>
          );
        })}
        <style>{`@keyframes g-float{from{transform:translateY(-3px)}to{transform:translateY(3px)}}`}</style>

        <div id="galaxy-detail" className="absolute bottom-4 left-4 w-[300px] max-w-[40%]">
          <Detail t={hover?.tech ?? null} />
        </div>
      </div>
    </div>
  );
}

/* Small screens: each cluster becomes its own mini constellation card. */
function GalaxyList() {
  const [sel, setSel] = useState<Tech | null>(null);
  return (
    <div className="mt-12 space-y-4">
      <Legend />
      <div className="sticky top-20 z-10">
        <Detail t={sel} />
      </div>
      {techCategories.map((c) => (
        <div key={c.id} className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_top_left,#1a0204,#080808_70%)] p-5">
          <div aria-hidden="true" className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-crimson/25 blur-2xl" />
          <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-white">
            <span className="h-3 w-3 rounded-full bg-crimson shadow-[0_0_12px_#e50914]" /> {c.label}
          </h3>
          <p className="mt-1 text-xs text-ash">{c.blurb}</p>
          <ul className="mt-4 flex flex-wrap gap-2 border-l border-crimson/40 pl-3">
            {c.items.map((t) => (
              <li key={t.name}>
                <button
                  type="button"
                  onClick={() => setSel(t)}
                  className={cn(
                    'flex items-center gap-2 rounded-full border px-3 py-2 text-xs transition-colors',
                    sel?.name === t.name ? 'border-crimson bg-crimson text-white' : 'border-white/10 bg-white/[0.04] text-white/85',
                  )}
                >
                  <span className={cn('h-2 w-2 rounded-full', t.level ? levelStyle[t.level].dot : 'bg-white/70')} aria-hidden="true" />
                  {t.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
