import { getLenis } from './smooth';

/** Smoothly scrolls to a section and keeps the URL hash in step. */
export function scrollToId(id: string) {
  const el = id === 'top' ? document.body : document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 72;
  const lenis = getLenis();
  if (lenis) {
    // Sections reveal as they pass, which can shift the layout during a long
    // glide, so settle on the exact spot once the scroll ends.
    let tries = 0;
    const settle = () => {
      if (id === 'top' || tries++ > 2) return;
      const d = el.getBoundingClientRect().top - 72;
      if (Math.abs(d) > 2) lenis.scrollTo(window.scrollY + d, { duration: 0.5, onComplete: settle });
    };
    lenis.scrollTo(y, { duration: 1.4, onComplete: settle });
  }
  else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  history.replaceState(null, '', `#${id}`);
  // Move focus for keyboard and screen reader users without a second jump.
  if (id !== 'top') {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}

/** Delegated handler for every in-page link. */
export function installAnchorScroll() {
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (!a) return;
    const id = a.getAttribute('href')!.slice(1);
    if (!id) return;
    e.preventDefault();
    scrollToId(id);
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
