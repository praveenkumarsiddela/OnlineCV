import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { WorldKind } from '../../content/experience';
import { cn } from '../../lib/cn';

/*
 * Red pencil drawings for each industry. Every line draws itself in when the
 * chapter scrolls into view, gets a slightly wobbly "pencil" filter and a
 * faint second stroke, and then keeps a small looping motion.
 * All drawings are original line art.
 */

const RED = '#ff3b3b';

function Ink({ d, w = 2.2, delay = 0, fill }: { d: string; w?: number; delay?: number; fill?: string }) {
  return (
    <>
      {fill && <path d={d} fill={fill} stroke="none" opacity=".55" />}
      <motion.path
        d={d}
        fill="none"
        stroke={RED}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 2.4, delay, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="#ff9a9a"
        strokeWidth={w * 0.45}
        strokeLinecap="round"
        transform="translate(1.6 1.2)"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.45 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 2.8, delay: delay + 0.3, ease: [0.65, 0, 0.35, 1] }}
      />
    </>
  );
}

function Art({ id, className, children, box = '0 0 400 400' }: { id: string; className: string; children: ReactNode; box?: string }) {
  return (
    <svg viewBox={box} data-art={id} className={cn('absolute overflow-visible', className)} aria-hidden="true">
      <g>{children}</g>
    </svg>
  );
}

function Defs({ id }: { id: string }) {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="3.2" />
        </filter>
        <pattern id={`${id}-hatch`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={RED} strokeWidth="1.1" opacity=".5" />
        </pattern>
      </defs>
    </svg>
  );
}

const loops = `
@keyframes sk-spin{to{transform:rotate(360deg)}}
@keyframes sk-spin-r{to{transform:rotate(-360deg)}}
@keyframes sk-bob{0%,100%{transform:translateY(-10px) rotate(-3deg)}50%{transform:translateY(10px) rotate(3deg)}}
@keyframes sk-helix{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
@keyframes sk-beat{0%,100%{transform:scale(1)}12%{transform:scale(1.12)}24%{transform:scale(.98)}36%{transform:scale(1.08)}}
@keyframes sk-flow{to{stroke-dashoffset:-60}}
@keyframes sk-blink{0%,100%{opacity:.15}50%{opacity:1}}
@keyframes sk-swing{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}
@keyframes sk-rise{0%{transform:translateY(30px);opacity:0}30%{opacity:1}100%{transform:translateY(-60px);opacity:0}}
@keyframes sk-sweep{0%,100%{transform:translate(-40px,10px) rotate(-8deg)}50%{transform:translate(60px,-20px) rotate(8deg)}}
@keyframes sk-clap{0%,70%,100%{transform:rotate(0)}80%{transform:rotate(-22deg)}90%{transform:rotate(0)}}
@keyframes sk-grow{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion: reduce){.sk *{animation:none!important}}
`;

const spin = (s: number, rev = false, origin = 'center') => ({ transformBox: 'fill-box' as const, transformOrigin: origin, animation: `${rev ? 'sk-spin-r' : 'sk-spin'} ${s}s linear infinite` });
const anim = (a: string, origin = 'center') => ({ transformBox: 'fill-box' as const, transformOrigin: origin, animation: a });

/* Healthcare: stethoscope, beating heart, spinning DNA, floating pills */
function Health({ id }: { id: string }) {
  const helix = Array.from({ length: 13 }, (_, i) => i * 26);
  const left = helix.map((y, i) => `${i ? 'L' : 'M'}${60 + Math.sin(y / 40) * 50} ${y + 20}`).join(' ');
  const right = helix.map((y, i) => `${i ? 'L' : 'M'}${60 - Math.sin(y / 40) * 50} ${y + 20}`).join(' ');
  return (
    <>
      <Art id={id} className="right-[2%] top-[4%] w-[min(30vw,380px)] opacity-70">
        <Ink d="M120 30 C 110 80 110 120 150 150 M200 30 C 210 80 210 120 170 150 M150 150 Q 160 165 170 150" />
        <Ink d="M160 158 C 160 240 120 280 160 320 C 200 360 280 340 300 280 C 315 235 290 200 290 180" delay={0.4} />
        <circle cx="120" cy="28" r="9" fill="none" stroke={RED} strokeWidth="2" />
        <circle cx="200" cy="28" r="9" fill="none" stroke={RED} strokeWidth="2" />
        <g style={anim('sk-bob 5s ease-in-out infinite')}>
          <Ink d="M290 180 m -32 0 a 32 32 0 1 0 64 0 a 32 32 0 1 0 -64 0" w={2.6} delay={1} fill={`url(#${id}-hatch)`} />
          <Ink d="M290 180 m -16 0 a 16 16 0 1 0 32 0 a 16 16 0 1 0 -32 0" delay={1.3} />
        </g>
      </Art>
      <Art id={id} className="bottom-[6%] right-[8%] hidden w-[min(18vw,220px)] opacity-70 md:block">
        <g style={anim('sk-beat 1.6s ease-in-out infinite')}>
          <Ink d="M200 340 C 80 260 30 200 40 130 C 50 60 140 40 200 110 C 260 40 350 60 360 130 C 370 200 320 260 200 340 Z" w={2.6} fill={`url(#${id}-hatch)`} />
        </g>
        <path d="M0 200 L120 200 L145 150 L170 260 L195 120 L220 230 L240 200 L400 200" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="60 400" style={{ animation: 'sk-flow 1.6s linear infinite' }} />
      </Art>
      <Art id={id} className="bottom-[4%] left-[2%] hidden h-[46vh] opacity-60 lg:block" box="0 0 120 360">
        <g style={anim('sk-helix 6s ease-in-out infinite')}>
          <Ink d={left} />
          <Ink d={right} delay={0.2} />
          {helix.map((y, i) => (
            <line key={i} x1={60 + Math.sin(y / 40) * 50} y1={y + 20} x2={60 - Math.sin(y / 40) * 50} y2={y + 20} stroke={RED} strokeWidth="1.4" opacity=".7" />
          ))}
        </g>
      </Art>
      <Art id={id} className="left-[42%] top-[8%] hidden w-[110px] opacity-60 md:block" box="0 0 200 200">
        <g style={anim('sk-bob 4s ease-in-out infinite')}>
          <Ink d="M40 120 L120 40 A 28 28 0 0 1 160 80 L80 160 A 28 28 0 0 1 40 120 Z M80 80 L120 120" fill={`url(#${id}-hatch)`} />
        </g>
      </Art>
      <Art id={id} className="left-[48%] bottom-[10%] hidden w-[90px] opacity-50 lg:block" box="0 0 200 200">
        <g style={spin(18)}>
          <Ink d="M80 30 H120 V80 H170 V120 H120 V170 H80 V120 H30 V80 H80 Z" w={2.6} />
        </g>
      </Art>
    </>
  );
}

/* AI products: brain with firing neurons, microchip with flowing traces */
function AIArt({ id }: { id: string }) {
  const nodes = [
    [140, 150], [190, 120], [240, 140], [280, 180], [170, 200], [230, 210], [150, 250], [210, 260], [270, 240],
  ];
  return (
    <>
      <Art id={id} className="left-[2%] top-[6%] w-[min(32vw,400px)] opacity-70">
        <Ink d="M200 70 C 150 40 90 60 90 110 C 50 120 50 180 80 200 C 60 240 90 290 140 290 C 160 330 230 330 250 300 C 300 310 340 270 320 230 C 350 200 340 140 300 130 C 300 80 250 60 200 70 Z" w={2.6} />
        <Ink d="M200 70 C 190 120 215 170 200 220 C 190 260 210 290 200 320" delay={0.5} w={1.6} />
        {nodes.map(([x, y], i) =>
          nodes.slice(i + 1, i + 3).map(([x2, y2], j) => <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke={RED} strokeWidth="1" opacity=".5" />),
        )}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" fill={i % 3 ? RED : '#fff'} style={{ animation: `sk-blink ${1.4 + (i % 4) * 0.4}s ${i * 0.2}s ease-in-out infinite` }} />
        ))}
      </Art>
      <Art id={id} className="bottom-[3%] left-[34%] hidden w-[min(16vw,220px)] opacity-65 md:block">
        <Ink d="M120 120 H280 V280 H120 Z" w={2.6} fill={`url(#${id}-hatch)`} />
        <Ink d="M160 160 H240 V240 H160 Z" delay={0.4} />
        {[140, 170, 200, 230, 260].map((v) => (
          <g key={v}>
            <path d={`M${v} 120 V60 M${v} 280 V340 M120 ${v} H60 M280 ${v} H340`} stroke={RED} strokeWidth="2" strokeDasharray="6 8" style={{ animation: 'sk-flow 1.2s linear infinite' }} />
          </g>
        ))}
        <text x="200" y="208" textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize="22" fill="#fff" opacity=".8">AI</text>
      </Art>
      <Art id={id} className="left-[46%] top-[10%] hidden w-[120px] opacity-50 lg:block" box="0 0 200 200">
        <g style={spin(14)}>
          <Ink d="M100 20 L170 60 L170 140 L100 180 L30 140 L30 60 Z M100 20 L100 180 M30 60 L170 140 M170 60 L30 140" w={2} />
        </g>
      </Art>
    </>
  );
}

/* Graduate study: mortarboard with swinging tassel, books, diploma, lightbulb */
function CampusArt({ id }: { id: string }) {
  return (
    <>
      <Art id={id} className="left-[4%] top-[8%] w-[min(26vw,320px)] opacity-70">
        <g style={anim('sk-bob 6s ease-in-out infinite')}>
          <Ink d="M200 80 L360 150 L200 220 L40 150 Z" w={2.8} fill={`url(#${id}-hatch)`} />
          <Ink d="M100 178 V250 C 140 290 260 290 300 250 V178" delay={0.4} />
          <g style={anim('sk-swing 2.6s ease-in-out infinite', '50% 0%')}>
            <Ink d="M200 150 L330 190 L330 280 M322 280 L338 280 L344 320 L316 320 Z" delay={0.8} w={2} />
          </g>
        </g>
      </Art>
      <Art id={id} className="bottom-[6%] right-[4%] hidden w-[min(24vw,300px)] opacity-70 md:block">
        <Ink d="M60 300 H340 V340 H60 Z M80 260 H320 V300 H80 Z M70 220 H300 V260 H70 Z" w={2.4} fill={`url(#${id}-hatch)`} />
        <Ink d="M120 220 C 140 140 260 140 280 220" delay={0.5} w={1.6} />
        <g style={anim('sk-bob 5s ease-in-out infinite')}>
          <Ink d="M160 60 H300 V140 H160 Z M150 60 a 10 40 0 0 0 0 80 M310 60 a 10 40 0 0 1 0 80 M190 90 H270 M190 110 H250" delay={1} />
          <circle cx="285" cy="130" r="12" fill={RED} opacity=".8" />
        </g>
      </Art>
      <Art id={id} className="right-[10%] top-[10%] hidden w-[110px] opacity-60 lg:block" box="0 0 200 260">
        <Ink d="M100 30 C 40 30 20 100 60 140 C 75 155 75 170 75 185 H125 C 125 170 125 155 140 140 C 180 100 160 30 100 30 Z M80 205 H120 M85 225 H115" w={2.4} />
        <circle cx="100" cy="100" r="34" fill="url(#bulb-glow)" style={{ animation: 'sk-blink 2.4s ease-in-out infinite' }} />
        <defs>
          <radialGradient id="bulb-glow">
            <stop offset="0" stopColor={RED} />
            <stop offset="1" stopColor={RED} stopOpacity="0" />
          </radialGradient>
        </defs>
      </Art>
    </>
  );
}

/* Enterprise: interlocking gears, a server rack, migration to the cloud */
function gear(cx: number, cy: number, r: number, teeth: number) {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 ? r : r + 14;
    const a2 = a + Math.PI / (teeth * 2);
    pts.push(`${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`, `${cx + Math.cos(a2) * rr} ${cy + Math.sin(a2) * rr}`);
  }
  return `M${pts.join(' L')} Z M${cx + r * 0.35} ${cy} A ${r * 0.35} ${r * 0.35} 0 1 0 ${cx - r * 0.35} ${cy} A ${r * 0.35} ${r * 0.35} 0 1 0 ${cx + r * 0.35} ${cy}`;
}
function EnterpriseArt({ id }: { id: string }) {
  return (
    <>
      <Art id={id} className="right-[2%] top-[4%] w-[min(30vw,380px)] opacity-70">
        <g style={spin(16)}>
          <Ink d={gear(150, 160, 80, 12)} w={2.4} fill={`url(#${id}-hatch)`} />
        </g>
        <g style={spin(11, true)}>
          <Ink d={gear(280, 270, 56, 9)} w={2.2} delay={0.4} />
        </g>
      </Art>
      <Art id={id} className="bottom-[6%] right-[6%] hidden w-[min(18vw,220px)] opacity-70 md:block" box="0 0 240 360">
        <Ink d="M40 20 H200 V340 H40 Z" w={2.6} />
        {[60, 120, 180, 240, 300].map((y, i) => (
          <g key={y}>
            <Ink d={`M55 ${y - 25} H185 V${y + 15} H55 Z`} w={1.6} delay={0.2 * i} />
            <circle cx="170" cy={y - 5} r="5" fill={RED} style={{ animation: `sk-blink ${0.8 + i * 0.3}s ease-in-out infinite` }} />
            <circle cx="152" cy={y - 5} r="5" fill="#fff" style={{ animation: `sk-blink ${1.3 + i * 0.2}s .3s ease-in-out infinite` }} />
          </g>
        ))}
      </Art>
      <Art id={id} className="bottom-[8%] left-[44%] hidden w-[200px] opacity-60 lg:block" box="0 0 300 260">
        <Ink d="M80 120 C 40 120 30 60 80 60 C 90 20 160 10 180 50 C 230 30 270 70 250 110 C 280 120 270 160 240 160 H80 C 50 160 50 120 80 120 Z" w={2.4} fill={`url(#${id}-hatch)`} />
        <g style={{ animation: 'sk-rise 2.4s ease-in infinite' }}>
          <path d="M150 250 V180 M130 200 L150 180 L170 200" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </Art>
    </>
  );
}

/* Analytics: a magnifier sweeping a growing bar chart, a pie, a trend line */
function InsightArt({ id }: { id: string }) {
  return (
    <>
      <Art id={id} className="right-[3%] top-[6%] w-[min(30vw,380px)] opacity-70">
        <Ink d="M40 340 H370 M40 340 V40" w={2.4} />
        {[70, 130, 190, 250, 310].map((x, i) => (
          <g key={x} style={anim(`sk-grow ${3 + i * 0.4}s ${i * -0.6}s ease-in-out infinite`, '50% 100%')}>
            <Ink d={`M${x} 340 V${300 - i * 50} H${x + 36} V340`} w={2} delay={0.15 * i} fill={`url(#${id}-hatch)`} />
          </g>
        ))}
        <g style={anim('sk-sweep 6s ease-in-out infinite')}>
          <Ink d="M200 140 m -50 0 a 50 50 0 1 0 100 0 a 50 50 0 1 0 -100 0 M236 176 L300 240" w={3} delay={1} />
        </g>
      </Art>
      <Art id={id} className="bottom-[6%] right-[10%] hidden w-[min(16vw,200px)] opacity-70 md:block">
        <g style={spin(30)}>
          <Ink d="M200 200 L200 60 A 140 140 0 0 1 333 243 Z" w={2.4} fill={`url(#${id}-hatch)`} />
          <Ink d="M200 200 L333 243 A 140 140 0 1 1 200 60" w={2.4} delay={0.4} />
        </g>
      </Art>
      <Art id={id} className="bottom-[8%] left-[44%] hidden w-[240px] opacity-60 lg:block" box="0 0 400 200">
        <Ink d="M10 170 L90 130 L150 150 L230 80 L300 100 L380 30 M350 30 H380 V60" w={2.6} />
        <path d="M10 170 L90 130 L150 150 L230 80 L300 100 L380 30" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="20 600" style={{ animation: 'sk-flow 1.8s linear infinite' }} />
      </Art>
    </>
  );
}

/* Entertainment: a spinning film reel, a clapperboard and a star */
function CinemaArt({ id }: { id: string }) {
  return (
    <>
      <Art id={id} className="left-[2%] top-[10%] hidden w-[min(20vw,260px)] opacity-60 md:block">
        <g style={spin(10)}>
          <Ink d="M200 50 a 150 150 0 1 0 0.1 0 Z" w={2.8} />
          {[0, 1, 2, 3, 4].map((k) => {
            const a = (k / 5) * Math.PI * 2;
            const x = 200 + Math.cos(a) * 85;
            const y = 200 + Math.sin(a) * 85;
            return <Ink key={k} d={`M${x + 34} ${y} a 34 34 0 1 0 -68 0 a 34 34 0 1 0 68 0`} w={2} delay={0.2 * k} fill={`url(#${id}-hatch)`} />;
          })}
          <circle cx="200" cy="200" r="14" fill={RED} />
        </g>
      </Art>
      <Art id={id} className="right-[3%] top-[12%] hidden w-[min(18vw,240px)] opacity-60 md:block">
        <Ink d="M60 160 H340 V340 H60 Z" w={2.6} fill={`url(#${id}-hatch)`} />
        <g style={anim('sk-clap 2.6s ease-in-out infinite', '0% 100%')}>
          <Ink d="M60 160 L330 90 L340 130 L70 200 Z M110 147 L140 110 M180 128 L210 92 M250 110 L280 74" w={2.4} delay={0.4} />
        </g>
        <Ink d="M100 220 H300 M100 260 H260 M100 300 H220" w={1.6} delay={0.8} />
      </Art>
      <Art id={id} className="bottom-[10%] right-[6%] hidden w-[120px] opacity-60 lg:block" box="0 0 200 200">
        <g style={spin(20)}>
          <Ink d="M100 10 L124 76 L194 76 L138 118 L158 186 L100 146 L42 186 L62 118 L6 76 L76 76 Z" w={2.4} fill={`url(#${id}-hatch)`} />
        </g>
      </Art>
    </>
  );
}

export function Sketches({ kind }: { kind: WorldKind }) {
  const id = `sk-${kind}`;
  return (
    <div aria-hidden="true" className="sk pointer-events-none absolute inset-0 -z-[4] overflow-hidden">
      <Defs id={id} />
      {kind === 'health' && <Health id={id} />}
      {kind === 'ai' && <AIArt id={id} />}
      {kind === 'campus' && <CampusArt id={id} />}
      {kind === 'enterprise' && <EnterpriseArt id={id} />}
      {kind === 'insight' && <InsightArt id={id} />}
      {kind === 'cinema' && <CinemaArt id={id} />}
      <style>{loops}</style>
    </div>
  );
}
