/** Smoothly scrolls to a section and keeps the URL hash in step. */
export function scrollToId(id: string) {
  const el = id === 'top' ? document.body : document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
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
