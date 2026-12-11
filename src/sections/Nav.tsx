import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { LinkedInIcon } from '../components/icons/Brand';
import { profile } from '../content/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../lib/cn';
import { scrollToId } from '../lib/scroll';
import { getLenis } from '../lib/smooth';

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'universe', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

const ids = navItems.map((n) => n.id);

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const { scrollY } = useScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 600 && y > prev + 4 && !open);
    if (y < prev - 4) setHidden(false);
  });

  // Mobile menu: lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    setTimeout(() => firstLink.current?.focus(), 150);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = prev;
      getLenis()?.start();
      window.removeEventListener('keydown', onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-5"
      >
        <nav
          aria-label="Primary"
          className={cn(
            'flex w-full max-w-6xl items-center justify-between gap-4 rounded-full px-3 py-2 transition-all duration-700 ease-[var(--ease-cinema)] md:px-4',
            scrolled ? 'glass shadow-[0_10px_40px_-10px_rgb(0_0_0/0.9)]' : 'border border-transparent bg-transparent',
          )}
        >
          <a href="#top" className="group flex items-center gap-3 rounded-full pl-1 pr-2" aria-label={`${profile.name}, back to top`}>
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-crimson to-blood font-display text-xs font-bold tracking-wider text-white shadow-[0_0_20px_-4px_#e50914]">
              {profile.initials}
              <span className="absolute inset-0 rounded-full border border-white/20 transition-transform duration-700 group-hover:rotate-180 group-hover:scale-125 group-hover:opacity-0" />
            </span>
            <span className="hidden font-display text-sm font-medium tracking-wide text-white sm:block">{profile.shortName}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-full px-4 py-2 text-sm transition-colors duration-300',
                    active === item.id ? 'text-white' : 'text-ash hover:text-white',
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06] ring-1 ring-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    >
                      <span className="absolute -bottom-px left-1/2 h-px w-6 -translate-x-1/2 bg-crimson shadow-[0_0_10px_#e50914]" />
                    </motion.span>
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-crimson/40 bg-crimson/10 px-4 py-2 text-sm text-white transition-colors hover:bg-crimson hover:text-white md:inline-flex"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative z-[60] grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={cn('absolute left-0 top-0 h-px w-5 bg-white transition-all duration-500', open && 'top-1.5 rotate-45 bg-crimson')} />
                <span className={cn('absolute bottom-0 right-0 h-px bg-white transition-all duration-500', open ? 'bottom-1.5 w-5 -rotate-45 bg-crimson' : 'w-3')} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.6rem) 2.6rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.6rem) 2.6rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.6rem) 2.6rem)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[55] flex flex-col bg-coal/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
          >
            <div aria-hidden="true" className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-crimson/20 blur-3xl" />
            <ul className="relative flex flex-1 flex-col justify-center gap-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
                >
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      setTimeout(() => scrollToId(item.id), 450);
                    }}
                    className="group flex items-baseline gap-4 py-2 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl"
                  >
                    <span className="font-mono text-xs text-crimson">0{i + 1}</span>
                    <span className={cn('transition-colors', active === item.id ? 'text-crimson' : 'group-hover:text-crimson')}>{item.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-6 py-4 font-display text-white"
            >
              <LinkedInIcon className="h-4 w-4" /> Connect on LinkedIn
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
