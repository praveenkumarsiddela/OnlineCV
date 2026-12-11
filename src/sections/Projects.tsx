import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import { projects, type ArtKind, type Project } from '../content/projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Tilt } from '../components/ui/Tilt';
import { GitHubIcon } from '../components/icons/Brand';
import { cn } from '../lib/cn';
import { getLenis } from '../lib/smooth';

const ease = [0.16, 1, 0.3, 1] as const;

const span: Record<string, string> = {
  spotify: 'md:col-span-6 lg:col-span-4 lg:row-span-2',
  insurance: 'md:col-span-6 lg:col-span-2 lg:row-span-2',
  sales: 'md:col-span-3 lg:col-span-2',
  course: 'md:col-span-3 lg:col-span-2',
  realtime: 'md:col-span-3 lg:col-span-2',
  bloodbank: 'md:col-span-3 lg:col-span-3',
  portfolio: 'md:col-span-6 lg:col-span-3',
};

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          index="05"
          kicker="Selected work"
          title="Projects that"
          accent="ship data."
          intro="Pipelines, databases, dashboards and apps from my studies and side work. Open any project for the full story."
        />

        <ul className="mt-16 grid auto-rows-[360px] grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[300px] lg:auto-rows-[280px]">
          {projects.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease }}
              className={cn(span[p.id] ?? 'md:col-span-3 lg:col-span-2')}
            >
              <Tilt max={4} className="h-full rounded-[1.75rem]">
                <ProjectCard p={p} onOpen={() => setOpen(p)} featured={p.size === 'xl'} />
              </Tilt>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

function ProjectCard({ p, onOpen, featured }: { p: Project; onOpen: () => void; featured?: boolean }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="view"
      aria-haspopup="dialog"
      className="group relative block h-full w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-coal text-left"
    >
      <motion.div layoutId={`img-${p.id}`} className="absolute inset-0">
        <Cover p={p} />
      </motion.div>
      {/* Grade + overlays */}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/0 transition-opacity duration-700 group-hover:opacity-90" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-blood/0 to-crimson/0 mix-blend-color transition-colors duration-700 group-hover:from-blood/30 group-hover:to-crimson/10" />
      <span aria-hidden="true" className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-crimson/25 to-transparent opacity-0 transition-all duration-1000 ease-[var(--ease-cinema)] group-hover:left-[120%] group-hover:opacity-100" />
      <span aria-hidden="true" className="absolute inset-x-6 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-crimson to-transparent transition-transform duration-700 group-hover:scale-x-100" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-6">
        <span className="glass rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/90">{p.category}</span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-void/40 text-white backdrop-blur transition-all duration-500 group-hover:rotate-90 group-hover:border-crimson group-hover:bg-crimson">
          <Plus className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        {p.year && <p className="font-mono text-xs text-crimson">{p.year}</p>}
        <h3 className={cn('mt-1 font-display font-semibold leading-tight tracking-tight text-white', featured ? 'text-3xl md:text-5xl' : 'text-2xl')}>{p.title}</h3>
        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[var(--ease-cinema)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className={cn('mt-3 max-w-xl text-sm leading-relaxed text-white/75', !featured && 'line-clamp-3')}>{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
              {p.tech.slice(0, featured ? 6 : 3).map((t) => (
                <li key={t} className="rounded-full border border-white/15 bg-void/50 px-2.5 py-1 font-mono text-[10px] text-white/80">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </button>
  );
}

function Cover({ p, large }: { p: Project; large?: boolean }) {
  if (p.image)
    return (
      <img
        src={p.image}
        alt={p.imageAlt ?? ''}
        loading={large ? 'eager' : 'lazy'}
        decoding="async"
        className={cn(
          'h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-cinema)] [filter:saturate(0.75)_contrast(1.05)_brightness(0.8)]',
          !large && 'group-hover:scale-110',
        )}
      />
    );
  return (
    <div className={cn('h-full w-full transition-transform duration-[1400ms] ease-[var(--ease-cinema)]', !large && 'group-hover:scale-110')}>
      <ProjectArt kind={p.art ?? 'stream'} />
    </div>
  );
}

/** Generated cover art for projects without a screenshot. */
function ProjectArt({ kind }: { kind: ArtKind }) {
  if (kind === 'dashboard')
    return (
      <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Abstract sales dashboard with bar and line charts">
        <rect width="600" height="400" fill="#0c0c0c" />
        <g fill="none" stroke="#fff" strokeOpacity=".07">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1="0" x2="600" y1={i * 50} y2={i * 50} />
          ))}
        </g>
        <rect x="30" y="30" width="250" height="140" rx="12" fill="#151515" stroke="#e50914" strokeOpacity=".3" />
        {[60, 90, 70, 110, 95, 125].map((h, i) => (
          <rect key={i} x={50 + i * 36} y={150 - h} width="20" height={h} rx="3" fill={i === 5 ? '#e50914' : '#3a0a0c'} />
        ))}
        <rect x="300" y="30" width="270" height="140" rx="12" fill="#151515" />
        <polyline points="320,140 360,110 400,120 440,80 480,95 520,60 550,70" fill="none" stroke="#ff3b3b" strokeWidth="3" />
        <polyline points="320,150 360,135 400,140 440,115 480,125 520,100 550,105" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="2" />
        <rect x="30" y="190" width="170" height="180" rx="12" fill="#151515" />
        <circle cx="115" cy="280" r="55" fill="none" stroke="#2a2a2a" strokeWidth="18" />
        <circle cx="115" cy="280" r="55" fill="none" stroke="#e50914" strokeWidth="18" strokeDasharray="230 400" transform="rotate(-90 115 280)" />
        <rect x="220" y="190" width="350" height="180" rx="12" fill="#151515" />
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i}>
            <rect x="240" y={210 + i * 32} width={70 + ((i * 47) % 90)} height="10" rx="5" fill="#fff" fillOpacity=".15" />
            <rect x="420" y={210 + i * 32} width={40 + ((i * 61) % 110)} height="10" rx="5" fill="#e50914" fillOpacity={0.3 + i * 0.12} />
          </g>
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Abstract stream of data flowing through processing nodes">
      <rect width="600" height="400" fill="#090909" />
      <defs>
        <radialGradient id="pa-g">
          <stop offset="0" stopColor="#e50914" stopOpacity=".6" />
          <stop offset="1" stopColor="#e50914" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="200" r="200" fill="url(#pa-g)" opacity=".5" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d={`M-20 ${60 + i * 22} C 180 ${40 + i * 22}, 240 200, 300 200 S 460 ${360 - i * 22}, 620 ${340 - i * 22}`}
          fill="none"
          stroke={i % 4 === 0 ? '#ff3b3b' : '#ffffff'}
          strokeOpacity={i % 4 === 0 ? 0.7 : 0.09}
          strokeWidth={i % 4 === 0 ? 1.6 : 1}
          className={i % 4 === 0 ? 'dash-flow' : undefined}
        />
      ))}
      <circle cx="300" cy="200" r="34" fill="#0b0b0b" stroke="#e50914" strokeWidth="2" />
      <text x="300" y="205" textAnchor="middle" fill="#fff" fontSize="14" fontFamily="JetBrains Mono, monospace">
        SPARK
      </text>
    </svg>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      getLenis()?.start();
      prevFocus?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-void/80 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-${p.id}`}
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] border border-white/10 bg-coal shadow-[0_0_120px_-20px_rgb(229_9_20/0.5)] md:rounded-[2rem]"
      >
        <div className="relative h-64 overflow-hidden md:h-96">
          <motion.div layoutId={`img-${p.id}`} className="absolute inset-0">
            <Cover p={p} large />
          </motion.div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-coal via-coal/40 to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-void/60 text-white backdrop-blur transition-colors hover:bg-crimson"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <p className="kicker">
              {p.category}
              {p.year && ` · ${p.year}`}
            </p>
            <h3 id={`modal-${p.id}`} className="mt-2 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              {p.title}
            </h3>
          </div>
        </div>

        <div className="grid gap-10 p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
          <div>
            <p className="text-lg leading-relaxed text-white/85">{p.summary}</p>
            <ul className="mt-6 space-y-3">
              {p.details.map((d) => (
                <li key={d} className="flex gap-3 text-white/75">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-crimson" />
                  <span className="leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
            {p.gallery?.map((g) => (
              <figure key={g.caption} className="mt-8 overflow-hidden rounded-2xl border border-white/10">
                <img src={g.src} alt={g.alt} loading="lazy" className={cn('w-full', g.light ? 'bg-white' : '')} />
                <figcaption className="border-t border-white/10 bg-void/60 px-4 py-3 font-mono text-xs text-ash">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
          <aside className="space-y-8">
            <div>
              <p className="kicker">Technologies</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-full border border-crimson/30 bg-crimson/10 px-3 py-1.5 font-mono text-xs text-white">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {p.architectureFlow && (
              <a href="#architecture" onClick={onClose} className="group flex items-center justify-between rounded-2xl border border-white/10 p-4 text-white transition-colors hover:border-crimson/50">
                <span>
                  <span className="kicker block">Architecture</span>
                  <span className="mt-1 block font-display">See it as a live diagram</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-crimson transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            )}
            {p.link && (
              <a
                href={p.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-full bg-crimson px-6 py-4 font-display text-white shadow-[0_10px_40px_-10px_#e50914] transition-colors hover:bg-[#f01420]"
              >
                <GitHubIcon className="h-5 w-5" /> {p.link.label}
              </a>
            )}
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}
