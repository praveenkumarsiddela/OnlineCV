import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Download, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '../content/profile';
import { navItems } from './Nav';
import { Magnetic } from '../components/ui/Magnetic';
import { SplitText } from '../components/motion/SplitText';
import { Reveal } from '../components/motion/Reveal';
import { GitHubIcon, LinkedInIcon } from '../components/icons/Brand';
import { cn } from '../lib/cn';

const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedInIcon },
  { label: 'GitHub', href: profile.github, icon: GitHubIcon },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden pt-28 md:pt-40">
      {/* Animated connecting lines */}
      <svg aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="none" className="absolute inset-0 -z-10 h-full w-full opacity-60">
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M-50 ${120 + i * 80} C 400 ${40 + i * 90}, 1100 ${820 - i * 70}, 1650 ${200 + i * 60}`}
            fill="none"
            stroke={i % 3 === 0 ? '#e50914' : '#ffffff'}
            strokeOpacity={i % 3 === 0 ? 0.45 : 0.05}
            className={i % 3 === 0 ? 'dash-flow' : undefined}
          />
        ))}
      </svg>
      <div aria-hidden="true" className="absolute bottom-0 left-1/2 -z-10 h-[600px] w-[1100px] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgb(229_9_20/0.35),transparent)]" />

      <div className="container-x">
        <Reveal className="mb-8 flex items-center gap-4">
          <span className="font-mono text-xs text-crimson">07</span>
          <span className="h-px w-12 bg-gradient-to-r from-crimson to-transparent" />
          <span className="kicker">Contact</span>
        </Reveal>
        <h2 id="contact-title" className="font-display text-[clamp(3rem,10vw,9.5rem)] font-bold leading-[0.88] tracking-[-0.05em] text-white">
          <SplitText text="Let’s build" />
          <br />
          <SplitText text="something" delay={0.1} />{' '}
          <SplitText text="trusted." delay={0.2} className="font-serif font-normal italic" wordClassName="text-gradient-red pr-[0.1em]" />
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-ash">Open to conversations about data platforms, lakehouse engineering and the work in between. The fastest way to reach me is email.</p>
            </Reveal>
            <Reveal delay={0.1}>
              <Magnetic strength={0.2} className="block">
                <a
                  href={`mailto:${profile.email}`}
                  className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-3xl border border-crimson/40 bg-crimson/10 p-6 transition-colors hover:bg-crimson"
                >
                  <span className="flex items-center gap-4">
                    <Mail className="h-6 w-6 text-crimson transition-colors group-hover:text-white" aria-hidden="true" />
                    <span>
                      <span className="kicker block group-hover:text-white/80">Email</span>
                      <span className="mt-1 block break-all font-display text-base text-white md:text-lg">{profile.email}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-white transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </Magnetic>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-wrap gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <Magnetic key={label} strength={0.4}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in a new tab)`}
                    className="group grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-white transition-all duration-500 hover:-translate-y-1 hover:border-crimson hover:bg-crimson hover:shadow-[0_10px_30px_-8px_#e50914]"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </Magnetic>
              ))}
              <Magnetic strength={0.3}>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-14 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 font-display text-sm text-white transition-colors hover:border-crimson hover:bg-crimson"
                >
                  <Download className="h-4 w-4" aria-hidden="true" /> Résumé (PDF)
                </a>
              </Magnetic>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-sm text-ash">
                Or call <a href={profile.phoneHref} className="text-white underline decoration-crimson/60 underline-offset-4 hover:decoration-crimson">{profile.phone}</a> · {profile.location}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>

      <Footer />
    </section>
  );
}

function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch(profile.formspree, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  };

  const field =
    'peer w-full rounded-2xl border border-white/10 bg-void/60 px-4 pb-3 pt-6 text-white placeholder-transparent outline-none transition-colors focus:border-crimson/70 focus:bg-void/80';
  const label =
    'pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-widest text-ash transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-crimson';

  return (
    <form onSubmit={onSubmit} className="glass space-y-4 rounded-[2rem] p-6 md:p-8" aria-describedby="form-status">
      <p className="kicker mb-2">Send a message</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" name="name" required autoComplete="name" placeholder="Name" className={field} />
          <label htmlFor="cf-name" className={label}>Name</label>
        </div>
        <div className="relative">
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
          <label htmlFor="cf-email" className={label}>Email</label>
        </div>
      </div>
      <div className="relative">
        <textarea id="cf-message" name="message" required rows={5} placeholder="Message" className={cn(field, 'resize-none')} />
        <label htmlFor="cf-message" className={label}>Message</label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p id="form-status" role="status" className={cn('text-sm', state === 'error' ? 'text-ember' : 'text-ash')}>
          {state === 'sent' && 'Thanks, your message is on its way.'}
          {state === 'error' && 'That did not send. Please email me directly.'}
        </p>
        <button
          type="submit"
          disabled={state === 'sending'}
          className="border-orbit group inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 py-3 font-display text-sm text-white shadow-[0_10px_40px_-10px_#e50914] transition-colors hover:bg-[#f01420] disabled:opacity-70"
        >
          {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : state === 'sent' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}
          {state === 'sending' ? 'Sending' : state === 'sent' ? 'Sent' : 'Send message'}
        </button>
      </div>
    </form>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-28 border-t border-white/5">
      <div aria-hidden="true" className="pointer-events-none overflow-hidden">
        <motion.p
          initial={{ y: '40%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="select-none whitespace-nowrap text-center font-display text-[17vw] font-bold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.12)]"
        >
          {profile.shortName.toUpperCase()}
        </motion.p>
      </div>
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
        <p className="text-sm text-ash">
          © {year} {profile.name}. Designed and built with React, TypeScript and Three.js.
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="text-ash transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="text-white transition-colors hover:text-crimson">
                Back to top ↑
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
