import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { profile } from '../content/profile';
import { Reveal } from '../components/motion/Reveal';
import { SplitText } from '../components/motion/SplitText';
import photo from '../assets/img/about-photo.webp';
import sketch from '../assets/img/about-sketch.webp';

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yBig = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [160, -120]);
  const word = useTransform(scrollYProgress, [0, 1], ['10%', '-30%']);

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" className="relative overflow-hidden py-28 md:py-40">
      {/* Giant background word, slides sideways on scroll */}
      <motion.div
        aria-hidden="true"
        style={{ x: word }}
        className="pointer-events-none absolute left-0 top-10 select-none will-change-transform whitespace-nowrap font-display text-[22vw] font-bold leading-none tracking-tighter text-white/[0.025]"
      >
        DATA · TRUST · SCALE
      </motion.div>

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Photos */}
        <div className="relative order-2 h-[560px] sm:h-[680px] lg:order-1 lg:col-span-5 lg:h-[760px]">
          <motion.figure style={{ y: yBig }} className="absolute left-0 top-0 h-[78%] w-[78%] overflow-hidden rounded-[2rem] metal will-change-transform">
            <img
              src={photo}
              alt={`Portrait of ${profile.name} in a navy blazer, smiling`}
              loading="lazy"
              decoding="async"
              width={1100}
              height={1100}
              className="h-full w-full object-cover object-top [filter:grayscale(0.35)_contrast(1.08)_brightness(0.9)]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-blood/50 via-transparent to-crimson/15 mix-blend-multiply" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
            <figcaption className="absolute bottom-5 left-5 kicker !text-white/70">Praveen Siddela</figcaption>
          </motion.figure>
          <motion.figure style={{ y: ySmall }} className="absolute bottom-0 right-0 h-[46%] w-[52%] will-change-transform overflow-hidden rounded-[1.5rem] border border-crimson/30 shadow-[0_30px_80px_-20px_rgb(229_9_20/0.45)]">
            <img
              src={sketch}
              alt=""
              loading="lazy"
              decoding="async"
              width={1000}
              height={1000}
              className="h-full w-full object-cover object-top"
            />
            <figcaption className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">Red pencil study</figcaption>
          </motion.figure>
          <div aria-hidden="true" className="absolute -left-6 top-1/3 h-40 w-40 rounded-full bg-crimson/25 blur-3xl" />
        </div>

        {/* Text */}
        <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-10">
          <Reveal className="mb-6 flex items-center gap-4">
            <span className="font-mono text-xs text-crimson">01</span>
            <span className="h-px w-12 bg-gradient-to-r from-crimson to-transparent" />
            <span className="kicker">About</span>
          </Reveal>
          <h2 id="about-title" className="font-display text-[clamp(2.3rem,5.4vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
            <SplitText text="I follow data from where it starts to where" />{' '}
            <SplitText text="people use it." delay={0.3} className="font-serif font-normal italic" wordClassName="text-gradient-red pr-[0.1em]" />
          </h2>

          <Reveal delay={0.15}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{profile.summary}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-5 max-w-2xl leading-relaxed text-ash">
              As Principal Information Systems Analyst at LA County DHS I led an Azure lakehouse that turned healthcare files into data people could trust. Today I am a {profile.role} at {profile.company}.
            </p>
          </Reveal>

          {/* Leadership */}
          <Reveal delay={0.15} className="mt-14 overflow-hidden rounded-3xl border border-crimson/30 bg-gradient-to-br from-blood/30 via-coal/80 to-coal p-2">
            <p className="flex items-center gap-3 px-5 pt-5 kicker !text-white">
              <span className="h-2 w-2 animate-pulse-red rounded-full bg-crimson" /> How I lead
            </p>
            <ol className="grid gap-px sm:grid-cols-2">
              {profile.leadership.map((m, i) => (
                <li key={m.title} className="group relative rounded-2xl p-5 transition-colors duration-500 hover:bg-crimson/[0.08]">
                  <span className="font-mono text-xs text-crimson">L-0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-medium text-white">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{m.text}</p>
                  <span aria-hidden="true" className="absolute bottom-0 left-5 h-px w-0 bg-crimson transition-all duration-700 group-hover:w-[calc(100%-2.5rem)]" />
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Method */}
          <Reveal delay={0.2} className="glass mt-6 rounded-3xl p-2">
            <p className="px-5 pt-5 kicker">How I work</p>
            <ol className="grid gap-px sm:grid-cols-2">
              {profile.method.map((m) => (
                <li key={m.k} className="group relative rounded-2xl p-5 transition-colors duration-500 hover:bg-white/[0.04]">
                  <span className="font-mono text-xs text-crimson">{m.k}</span>
                  <h3 className="mt-3 font-display text-lg font-medium text-white">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{m.text}</p>
                  <span aria-hidden="true" className="absolute bottom-0 left-5 h-px w-0 bg-crimson transition-all duration-700 group-hover:w-[calc(100%-2.5rem)]" />
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      {/* Industries marquee */}
      <div aria-hidden="true" className="relative mt-24 overflow-hidden border-y border-white/5 py-6 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-4xl font-semibold tracking-tight text-white/15 md:text-6xl">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-12">
              {[...profile.industries, 'Lakehouse', 'Medallion', 'Delta Lake', 'PySpark'].map((t) => (
                <span key={t} className="flex items-center gap-12">
                  {t}
                  <span className="h-2 w-2 rounded-full bg-crimson/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
