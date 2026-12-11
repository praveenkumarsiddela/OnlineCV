import { SplitText } from '../motion/SplitText';
import { Reveal } from '../motion/Reveal';
import { cn } from '../../lib/cn';

interface Props {
  index: string;
  kicker: string;
  title: string;
  accent?: string;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}

/** Editorial section heading: index + kicker, display title with a serif accent word. */
export function SectionHeading({ index, kicker, title, accent, intro, align = 'left', className, id }: Props) {
  return (
    <header className={cn('relative', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal className={cn('mb-6 flex items-center gap-4', align === 'center' && 'justify-center')}>
        <span className="font-mono text-xs text-crimson">{index}</span>
        <span className="h-px w-12 bg-gradient-to-r from-crimson to-transparent" />
        <span className="kicker">{kicker}</span>
      </Reveal>
      <h2 id={id} className="font-display text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-white">
        <SplitText text={title} />
        {accent && (
          <>
            {' '}
            <SplitText text={accent} delay={0.15} className="font-serif font-normal italic tracking-[-0.02em]" wordClassName="text-gradient-red pr-[0.12em]" />
          </>
        )}
      </h2>
      {intro && (
        <Reveal delay={0.2}>
          <p className={cn('mt-8 max-w-2xl text-lg leading-relaxed text-ash md:text-xl', align === 'center' && 'mx-auto')}>{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
