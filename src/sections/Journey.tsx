import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowUpRight, MapPin, MousePointerClick } from 'lucide-react';
import { PowerUp } from '../components/motion/PowerUp';
import { chapters, type Chapter } from '../content/experience';
import { World } from '../components/worlds/Worlds';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/motion/Reveal';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../lib/cn';

const ids = chapters.map((c) => `chapter-${c.id}`);
const ease = [0.16, 1, 0.3, 1] as const;

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const { scrollYProgress: whole } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const hudO = useTransform(whole, [0, 0.06, 0.93, 0.97], [0, 1, 1, 0]);
  const active = useActiveSection(ids);

  return (
    <section id="journey" ref={ref} aria-labelledby="journey-title" className="relative">
      <div className="container-x pb-10 pt-28 md:pt-40">
        <SectionHeading
          id="journey-title"
          index="02"
          kicker="The journey"
          title="Six worlds."
          accent="One craft."
          intro="From the entertainment industry today, back through healthcare lakehouses in Los Angeles to my first dashboards in Hyderabad. Scroll through each chapter."
        />
      </div>

      {/* Chapter HUD: desktop timeline that fills as you scroll */}
      <nav aria-label="Career chapters" className="pointer-events-none sticky top-0 z-20 hidden h-0 xl:block">
        <motion.div style={{ opacity: hudO }} className="pointer-events-auto absolute left-6 top-[22vh] flex h-[56vh] gap-4 2xl:left-10">
          <div className="relative w-px bg-white/10">
            <motion.div style={{ scaleY: progress }} className="absolute inset-0 origin-top bg-gradient-to-b from-crimson to-ember shadow-[0_0_10px_#e50914]" />
          </div>
          <ol className="flex flex-col justify-between">
            {chapters.map((c) => {
              const on = active === `chapter-${c.id}`;
              return (
                <li key={c.id}>
                  <a href={`#chapter-${c.id}`} className="group flex items-center gap-3 py-1" aria-current={on ? 'step' : undefined}>
                    <span className={cn('font-mono text-[10px] transition-colors', on ? 'text-crimson' : 'text-white/30 group-hover:text-white/70')}>{c.index}</span>
                    <span
                      className={cn(
                        'text-xs transition-all duration-500',
                        on ? 'translate-x-0 text-white opacity-100' : '-translate-x-1 text-ash opacity-0 group-hover:translate-x-0 group-hover:opacity-100',
                      )}
                    >
                      {c.shortName}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </nav>

      {chapters.map((c) => (
        <ChapterScene key={c.id} chapter={c} />
      ))}
    </section>
  );
}

function ChapterScene({ chapter: c }: { chapter: Chapter }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Background drifts slower than the page, scales and fades at the edges.
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.02, 1.12]);
  const bgO = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const idxY = useTransform(scrollYProgress, [0, 1], [120, -120]);

  return (
    <article
      id={`chapter-${c.id}`}
      ref={ref}
      aria-labelledby={`title-${c.id}`}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden py-28"
    >
      <motion.div aria-hidden="true" style={{ y: bgY, scale: bgScale, opacity: bgO }} className="absolute inset-0 -z-10">
        <World kind={c.world} />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />
        <div className={cn('absolute inset-0', overlay[c.world])} />
      </motion.div>
      <motion.span
        aria-hidden="true"
        style={{ y: idxY }}
        className={cn(
          'pointer-events-none absolute -z-[5] select-none font-display text-[42vw] font-bold leading-none tracking-tighter text-transparent opacity-[0.08] [-webkit-text-stroke:1.5px_#e50914] md:text-[30vw]',
          c.world === 'campus' || c.world === 'cinema' ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2' : 'right-[-4vw] top-[5vh]',
        )}
      >
        {c.index}
      </motion.span>
      {c.world === 'cinema' ? (
        <PowerUp className="container-x relative cursor-crosshair xl:pl-40">
          <Layout c={c} />
        </PowerUp>
      ) : (
        <div className="container-x relative xl:pl-40">
          <Layout c={c} />
        </div>
      )}
    </article>
  );
}

const overlay: Record<Chapter['world'], string> = {
  insight: 'bg-gradient-to-r from-void via-void/80 to-transparent',
  enterprise: 'bg-gradient-to-r from-void/95 via-void/70 to-void/20',
  campus: 'bg-void/55',
  ai: 'bg-gradient-to-l from-void/85 via-void/45 to-void/60',
  health: 'bg-gradient-to-r from-void/90 via-void/70 to-void/20',
  cinema: 'bg-[radial-gradient(ellipse_at_center,rgb(5_5_5/0.55),rgb(5_5_5/0.85))]',
};

/* Shared pieces ---------------------------------------------------------- */

function Brand({ c, center, right }: { c: Chapter; center?: boolean; right?: boolean }) {
  return (
    <div className={cn(center && 'text-center', right && 'lg:text-right')}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
        className={cn('mb-5 flex flex-wrap items-center gap-3', center && 'justify-center', right && 'lg:justify-end')}
      >
        <span className="rounded-full border border-crimson/40 bg-crimson/10 px-3 py-1 font-mono text-[11px] tracking-widest text-white">CH. {c.index}</span>
        <span className="kicker">{c.industry}</span>
        <span className="kicker text-white/60">· {c.years}</span>
      </motion.div>
      <motion.h3
        id={`title-${c.id}`}
        initial={{ opacity: 0, letterSpacing: '0.3em', filter: 'blur(12px)' }}
        whileInView={{ opacity: 1, letterSpacing: '-0.035em', filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 1.3, ease }}
        className={cn(
          'font-display font-bold uppercase leading-[0.95] text-white',
          c.company.length > 30 ? 'text-[clamp(1.9rem,4.2vw,3.8rem)]' : 'text-[clamp(2.2rem,5.6vw,5.2rem)]',
        )}
      >
        {c.company}
      </motion.h3>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3, ease }}
        className={cn('mt-6 h-px w-40 bg-gradient-to-r from-crimson to-transparent', center ? 'mx-auto origin-center' : right ? 'origin-left lg:ml-auto lg:origin-right lg:bg-gradient-to-l' : 'origin-left')}
      />
    </div>
  );
}

function Roles({ c }: { c: Chapter }) {
  return (
    <ul className="space-y-3">
      {c.roles.map((r) => (
        <li key={r.title} className="flex flex-col gap-1">
          <span className="font-display text-lg text-white md:text-xl">
            {r.title}
            {r.note && <span className="ml-2 align-middle text-xs text-ash">({r.note})</span>}
          </span>
          <span className="flex flex-wrap items-center gap-x-3 font-mono text-xs text-ash">
            {r.period}
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {r.location}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Chips({ items, center }: { items: string[]; center?: boolean }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', center && 'justify-center')} aria-label="Technologies">
      {items.map((t, i) => (
        <motion.li
          key={t}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.05, duration: 0.6, ease }}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-white/80 backdrop-blur"
        >
          {t}
        </motion.li>
      ))}
    </ul>
  );
}

function Stats({ c, big }: { c: Chapter; big?: boolean }) {
  if (!c.stats?.length) return null;
  return (
    <dl className={cn('grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10', big ? 'grid-cols-2' : c.stats.length === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3')}>
      {c.stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.8 }}
          className="bg-coal/85 p-5 backdrop-blur md:p-6"
        >
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className={cn('block font-display font-semibold tracking-tight text-white', big ? 'text-3xl md:text-5xl' : 'text-3xl md:text-4xl')}>{s.value}</span>
            <span className="mt-2 block text-xs leading-snug text-ash md:text-sm">{s.label}</span>
            {s.note && <span className="mt-2 inline-block rounded-full bg-crimson/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ember">{s.note}</span>}
          </dd>
        </motion.div>
      ))}
    </dl>
  );
}

function Story({ c, className }: { c: Chapter; className?: string }) {
  return (
    <Reveal className={className}>
      <p className="font-serif text-3xl italic leading-tight text-white md:text-5xl">{c.headline}</p>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{c.story}</p>
    </Reveal>
  );
}

/* Six compositions, one per world ------------------------------------- */

function Layout({ c }: { c: Chapter }) {
  switch (c.world) {
    case 'cinema':
      return (
        <div>
          <div className="mx-auto max-w-5xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-crimson/50 bg-void/60 px-5 py-2 font-mono text-xs uppercase tracking-[0.3em] text-white backdrop-blur"
            >
              <span className="h-2 w-2 animate-pulse-red rounded-full bg-crimson" /> Now showing
            </motion.p>
            <Brand c={c} center />
            <Story c={c} className="mx-auto mt-10 [&_p]:mx-auto" />
            <div className="mt-8 flex justify-center">
              <div className="glass-red rounded-2xl px-6 py-4 text-left">
                <Roles c={c} />
              </div>
            </div>
          </div>
          <div className="mx-auto mt-14 max-w-6xl">
            <Stats c={c} />
          </div>
          {c.missions && (
            <ol className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.missions.map((m, i) => (
                <motion.li
                  key={m.code}
                  initial={{ opacity: 0, y: 30, rotate: i % 2 ? 1.5 : -1.5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.6 : -0.6 }}
                  whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}
                  className="group relative overflow-hidden rounded-xl border-2 border-white/80 bg-coal p-5 shadow-[6px_6px_0_#e50914]"
                >
                  <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(229_9_20/0.35)_1.2px,transparent_1.4px)] [background-size:10px_10px] opacity-40 transition-opacity group-hover:opacity-80" />
                  <div className="relative">
                    <span className="inline-block -rotate-2 bg-crimson px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white">{m.code}</span>
                    <h4 className="mt-3 font-display text-xl font-bold uppercase italic tracking-tight text-white">{m.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{m.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          )}
          <div className="mt-10 flex flex-col items-center gap-6">
            <Chips items={c.tech} center />
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ash">
              <MousePointerClick className="h-4 w-4 text-crimson" aria-hidden="true" /> Click anywhere in this scene
            </p>
          </div>
        </div>
      );
    case 'health':
      return (
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Brand c={c} />
            <Story c={c} className="mt-8" />
            <div className="mt-8">
              <Roles c={c} />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-5">
            <Stats c={c} big />
            <Chips items={c.tech} />
            <a href="#architecture" className="group inline-flex items-center gap-2 font-display text-sm text-white">
              <span className="border-b border-crimson/60 pb-0.5 transition-colors group-hover:border-white">See these pipelines as live diagrams</span>
              <ArrowUpRight className="h-4 w-4 text-crimson transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      );
    case 'ai':
      return (
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-6 lg:col-start-7 lg:text-right">
            <Brand c={c} right />
            <Story c={c} className="mt-8 lg:[&_p]:ml-auto" />
            <div className="mt-8 lg:flex lg:justify-end">
              <Roles c={c} />
            </div>
          </div>
          <div className="space-y-6 lg:order-1 lg:col-span-5">
            <Stats c={c} big />
            <Chips items={c.tech} />
          </div>
        </div>
      );
    case 'campus':
      return (
        <div className="mx-auto max-w-4xl text-center">
          <Brand c={c} center />
          <motion.p
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease }}
            className="mt-10 font-display text-[clamp(6rem,20vw,14rem)] font-bold leading-none tracking-tighter text-chrome"
          >
            4.0
          </motion.p>
          <p className="kicker -mt-2">GPA · M.S. Information Technology</p>
          <Story c={c} className="mx-auto mt-10 [&_p]:mx-auto" />
          <div className="glass mx-auto mt-10 inline-block rounded-3xl p-6 text-left md:p-8">
            <Roles c={c} />
          </div>
        </div>
      );
    case 'enterprise':
      return (
        <div className="max-w-5xl">
          <Brand c={c} />
          <div className="mt-10 grid items-end gap-10 md:grid-cols-[1.1fr_1fr]">
            <div>
              <Story c={c} />
              <div className="relative mt-8 border-l border-crimson/40 pl-6">
                <Roles c={c} />
              </div>
            </div>
            <div className="space-y-6">
              <Stats c={c} big />
              <Chips items={c.tech} />
            </div>
          </div>
        </div>
      );
    case 'insight':
      return (
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Brand c={c} />
            <Story c={c} className="mt-8" />
            <div className="mt-8">
              <Roles c={c} />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-5 lg:col-start-8">
            <Stats c={c} big />
            <Chips items={c.tech} />
          </div>
        </div>
      );
  }
}
