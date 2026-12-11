import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { LinkedInIcon } from '../components/icons/Brand';
import { profile } from '../content/profile';
import { ButtonLink } from '../components/ui/Button';
import { DataStreams } from '../components/ambient/DataStreams';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMediaQuery';
import portrait from '../assets/img/portrait-cutout.webp';
import portraitSm from '../assets/img/portrait-cutout-sm.webp';

const HeroScene = lazy(() => import('../components/ambient/HeroScene'));

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();
  const [line, setLine] = useState(0);
  const [scene, setScene] = useState(false);

  // Load the 3D scene after the page is idle so it never blocks first paint.
  useEffect(() => {
    if (reduced || !ready) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const go = () => setScene(true);
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 1200 });
    else setTimeout(go, 400);
  }, [reduced, ready]);

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setLine((l) => (l + 1) % profile.heroLines.length), 2600);
    return () => clearInterval(t);
  }, [reduced]);

  // Scroll-out: content lifts and fades, portrait sinks a little slower (depth).
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const contentO = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // Pointer parallax layers.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const layer1x = useTransform(sx, (v) => v * 18);
  const layer1y = useTransform(sy, (v) => v * 12);
  const layer2x = useTransform(sx, (v) => v * -26);
  const layer2y = useTransform(sy, (v) => v * -16);
  const tiltY = useTransform(sx, (v) => v * 6);
  const tiltX = useTransform(sy, (v) => v * -4);

  const onMove = (e: React.PointerEvent) => {
    if (!fine || reduced) return;
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const show = ready ? 'show' : 'hide';
  const up = (d: number) => ({
    hide: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1.1, delay: d, ease } },
  });

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24"
    >
      {/* Background: gradient + 3D scene + streams */}
      <motion.div aria-hidden="true" style={{ scale: bgScale }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_72%_45%,rgb(139_0_0/0.45),transparent_70%),radial-gradient(50%_50%_at_10%_90%,rgb(229_9_20/0.12),transparent_70%)]" />
        {scene && (
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        )}
        <DataStreams className="opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-void to-transparent" />
      </motion.div>

      {/* Huge outlined monogram behind everything */}
      <motion.div
        aria-hidden="true"
        style={{ x: layer2x, y: layer2y }}
        className="pointer-events-none absolute -right-[6vw] top-[8vh] -z-10 select-none font-display text-[38vw] font-bold leading-none tracking-tighter text-transparent opacity-[0.07] [-webkit-text-stroke:1px_#fff] lg:text-[30vw]"
      >
        {profile.initials}
      </motion.div>

      <div className="container-x grid items-center gap-10 lg:relative lg:grid-cols-12">
        {/* Portrait */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 1.08, filter: 'blur(14px)' }}
          animate={ready ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : undefined}
          transition={{ duration: 1.6, ease, delay: 0.1 }}
          className="pointer-events-none absolute inset-x-0 top-12 -z-[5] mx-auto h-[48svh] max-w-md opacity-80 [mask-image:linear-gradient(to_bottom,black_45%,transparent_92%)] md:top-16 md:h-[56svh] md:max-w-lg lg:pointer-events-auto lg:relative lg:top-0 lg:order-2 lg:col-span-5 lg:h-auto lg:max-w-none lg:opacity-100 lg:[mask-image:none]"
        >
          <motion.div style={{ x: layer1x, y: layer1y, rotateY: tiltY, rotateX: tiltX, transformPerspective: 1200 }} className="relative mx-auto aspect-square h-full max-h-[78vh] lg:h-auto lg:w-full">
            {/* Red rim halo + rotating ring */}
            <div aria-hidden="true" className="absolute left-1/2 top-[38%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(229_9_20/0.55),rgb(139_0_0/0.25)_55%,transparent)] blur-2xl" />
            <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute left-1/2 top-[38%] w-[96%] -translate-x-1/2 -translate-y-1/2 animate-[spin_40s_linear_infinite] opacity-70">
              <circle cx="100" cy="100" r="96" fill="none" stroke="#e50914" strokeOpacity=".45" strokeWidth=".4" strokeDasharray="1 3" />
              <circle cx="100" cy="100" r="88" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth=".3" />
              <path d="M100 4 a96 96 0 0 1 80 43" fill="none" stroke="#e50914" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="180" cy="47" r="2" fill="#ff4d4d" />
            </svg>
            <picture>
              <source media="(max-width: 767px)" srcSet={portraitSm} />
              <img
                src={portrait}
                alt={`Portrait of ${profile.name}`}
                width={900}
                height={872}
                fetchPriority="high"
                className="relative h-full w-full object-contain object-bottom [filter:contrast(1.08)_saturate(0.9)_drop-shadow(-18px_0_30px_rgb(229_9_20/0.35))] [mask-image:linear-gradient(to_bottom,black_70%,transparent_98%)]"
              />
            </picture>
            {/* Red rim light, masked to the portrait's own silhouette */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(100deg,transparent_45%,rgb(229_9_20/0.45))] mix-blend-screen"
              style={{ maskImage: `url(${portrait})`, WebkitMaskImage: `url(${portrait})`, maskSize: 'contain', WebkitMaskSize: 'contain', maskPosition: 'bottom', WebkitMaskPosition: 'bottom', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' }}
            />
            {/* Floating glass chip */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={ready ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 1.1, duration: 1, ease }}
              className="glass absolute bottom-[18%] right-0 hidden rounded-2xl px-4 py-3 lg:block"
            >
              <p className="kicker !text-[0.62rem]">Currently</p>
              <p className="mt-1 font-display text-sm text-white">{profile.role}</p>
              <p className="text-xs text-ash">{profile.company}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={ready ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 1.3, duration: 1, ease }}
              className="glass-red absolute -left-[12%] bottom-[34%] hidden items-center gap-3 rounded-2xl px-4 py-3 lg:flex"
            >
              <span className="h-2 w-2 animate-pulse-red rounded-full bg-crimson" />
              <span className="font-mono text-xs text-white">Bronze → Silver → Gold</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Copy */}
        <motion.div style={{ y: contentY, opacity: contentO }} className="relative lg:order-1 lg:col-span-7">
          <motion.div initial="hide" animate={show} variants={up(0.2)} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white">
              <span className="h-1.5 w-1.5 animate-pulse-red rounded-full bg-crimson" />
              {profile.role} · {profile.company}
            </span>
          </motion.div>

          <h1 id="hero-title" className="font-display font-bold leading-[0.82] tracking-[-0.055em] text-white">
            <span className="sr-only">
              {profile.name}, {profile.role}
            </span>
            <span aria-hidden="true" className="block overflow-hidden pb-2">
              <motion.span
                className="block text-[clamp(3.4rem,min(12.5vw,19vh),11rem)] text-chrome"
                initial={{ y: '105%' }}
                animate={ready ? { y: '0%' } : undefined}
                transition={{ duration: 1.2, ease, delay: 0.25 }}
              >
                {profile.firstName}
              </motion.span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden pb-3">
              <motion.span
                className="block text-[clamp(3.4rem,min(12.5vw,19vh),11rem)]"
                initial={{ y: '105%' }}
                animate={ready ? { y: '0%' } : undefined}
                transition={{ duration: 1.2, ease, delay: 0.38 }}
              >
                {profile.lastName}
                <span className="text-crimson">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div initial="hide" animate={show} variants={up(0.6)} className="mt-2 flex min-h-[1.6em] items-baseline gap-3 font-serif text-[clamp(1.5rem,3.2vw,2.6rem)] italic leading-tight text-white/90">
            <span className="text-ash not-italic font-sans text-base md:text-lg">leads</span>
            <span className="relative inline-grid" aria-live="off">
              <AnimatePresence mode="wait">
                <motion.span
                  key={line}
                  initial={{ y: '60%', opacity: 0, filter: 'blur(8px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: '-60%', opacity: 0, filter: 'blur(8px)' }}
                  transition={{ duration: 0.55, ease }}
                  className="text-gradient-red pr-2"
                >
                  {profile.heroLines[line]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p initial="hide" animate={show} variants={up(0.75)} className="mt-4 max-w-xl text-base leading-relaxed text-ash md:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div initial="hide" animate={show} variants={up(0.9)} className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#journey" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
              Enter the story
            </ButtonLink>
            <ButtonLink href={profile.linkedin} target="_blank" rel="noopener noreferrer" variant="ghost" icon={<LinkedInIcon className="h-4 w-4" />}>
              LinkedIn
            </ButtonLink>
            <ButtonLink href="#contact" variant="glass" icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
              Let’s talk
            </ButtonLink>
          </motion.div>

          <motion.dl initial="hide" animate={show} variants={up(1.05)} className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-5">
            <div>
              <dt className="kicker !text-[0.6rem]">Experience</dt>
              <dd className="mt-1 font-display text-2xl text-white md:text-3xl">{profile.experienceLabel}</dd>
            </div>
            <div>
              <dt className="kicker !text-[0.6rem]">Industries</dt>
              <dd className="mt-1 font-display text-2xl text-white md:text-3xl">{profile.industries.length}</dd>
            </div>
            <div>
              <dt className="kicker !text-[0.6rem]">Led as</dt>
              <dd className="mt-1 font-display text-2xl text-white md:text-3xl">Principal</dd>
            </div>
          </motion.dl>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ash md:flex"
        aria-label="Scroll to About"
      >
        <span className="kicker !text-[0.6rem]">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-crimson" />
        </span>
        <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
      </motion.a>
    </section>
  );
}
