import { cn } from '../../lib/cn';

const COLS = [6, 14, 23, 37, 52, 66, 79, 88, 95];

/** Thin vertical lines with light pulses travelling down them. CSS only. */
export function DataStreams({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {COLS.map((left, i) => (
        <div key={left} className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.05] to-transparent" style={{ left: `${left}%` }}>
          <span
            className="absolute left-[-1px] h-24 w-[3px] rounded-full bg-gradient-to-b from-transparent via-crimson to-transparent opacity-70 will-change-transform"
            style={{ animation: `stream ${5 + (i % 4) * 1.7}s linear ${-i * 1.3}s infinite` }}
          />
        </div>
      ))}
      <style>{`@keyframes stream{from{transform:translateY(-120px)}to{transform:translateY(110vh)}}`}</style>
    </div>
  );
}
