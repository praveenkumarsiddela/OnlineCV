import { motion } from 'motion/react';
import { createElement, type ElementType } from 'react';
import { cn } from '../../lib/cn';

interface SplitTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

/** Masked word-by-word reveal. Screen readers get the plain string. */
export function SplitText({ text, as = 'span', className, wordClassName, delay = 0, stagger = 0.06, immediate }: SplitTextProps) {
  const words = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return createElement(
    as,
    { className: cn(className), 'aria-label': text },
    <motion.span aria-hidden="true" initial="hide" {...trigger} className="inline">
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={cn('inline-block will-change-transform', wordClassName)}
            variants={{
              hide: { y: '110%', rotate: 4 },
              show: { y: '0%', rotate: 0, transition: { duration: 0.9, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.span>,
  );
}
