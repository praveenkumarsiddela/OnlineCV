import type { WorldKind } from '../../content/experience';

/*
 * Custom-drawn cinematic environments, one per company. They are SVG + CSS so
 * they stay sharp at any size, weigh a few KB, and share one colour grade.
 * All motion is CSS keyframes, which the global reduced-motion rule stops.
 */

const common = 'absolute inset-0 h-full w-full';

function Defs() {
  return (
    <defs>
      <linearGradient id="w-red" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#ff3b3b" />
        <stop offset="1" stopColor="#8b0000" />
      </linearGradient>
      <linearGradient id="w-fade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#e50914" stopOpacity=".55" />
        <stop offset="1" stopColor="#e50914" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="w-glow">
        <stop offset="0" stopColor="#e50914" stopOpacity=".7" />
        <stop offset="1" stopColor="#e50914" stopOpacity="0" />
      </radialGradient>
      <pattern id="w-halftone" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="7" cy="7" r="1.6" fill="#e50914" fillOpacity=".35" />
      </pattern>
      <filter id="w-sketch" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <pattern id="w-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <line x1="0" y1="0" x2="0" y2="9" stroke="#e50914" strokeOpacity=".28" strokeWidth="1" />
      </pattern>
      <pattern id="w-hatch-w" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)">
        <line x1="0" y1="0" x2="0" y2="7" stroke="#fff" strokeOpacity=".09" strokeWidth="1" />
      </pattern>
      <pattern id="w-hex" width="56" height="97" patternUnits="userSpaceOnUse" patternTransform="scale(.7)">
        <path d="M28 0 56 16v32L28 64 0 48V16Zm0 64v33" fill="none" stroke="#fff" strokeOpacity=".06" />
      </pattern>
    </defs>
  );
}

/** Perspective floor grid shared by a few worlds. */
function Floor({ y = 620, color = '#e50914', opacity = 0.35 }: { y?: number; color?: string; opacity?: number }) {
  const lines = [];
  for (let i = -16; i <= 16; i++) lines.push(<line key={`v${i}`} x1={800 + i * 18} y1={y} x2={800 + i * 220} y2={900} />);
  const h = [];
  for (let i = 0; i < 9; i++) {
    const t = Math.pow(i / 8, 2.2);
    h.push(<line key={`h${i}`} x1="0" x2="1600" y1={y + t * (900 - y)} y2={y + t * (900 - y)} />);
  }
  return (
    <g stroke={color} strokeOpacity={opacity} strokeWidth="1">
      {lines}
      {h}
    </g>
  );
}

/* 01 · Netcon: analytics dashboards rising out of a grid. */
function Insight() {
  const bars = [120, 190, 150, 260, 210, 320, 280, 380, 340, 430];
  return (
    <svg className={common} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <rect width="1600" height="900" fill="#070707" />
      <Floor y={640} opacity={0.22} />
      <g transform="translate(880 620)">
        {bars.map((h, i) => (
          <g key={i} style={{ transformOrigin: `${i * 62 + 20}px 0`, animation: `w-rise 1.6s ${i * 0.08}s cubic-bezier(.16,1,.3,1) both` }}>
            <rect x={i * 62} y={-h} width="40" height={h} fill="url(#w-fade)" />
            <rect x={i * 62} y={-h} width="40" height="2" fill="#ff3b3b" />
          </g>
        ))}
        <polyline
          points={bars.map((h, i) => `${i * 62 + 20},${-h - 40}`).join(' ')}
          fill="none"
          stroke="#fff"
          strokeOpacity=".7"
          strokeWidth="2"
          className="dash-flow"
        />
        {bars.map((h, i) => (
          <circle key={i} cx={i * 62 + 20} cy={-h - 40} r="4" fill="#e50914" />
        ))}
      </g>
      <g fill="url(#w-hatch-w)" stroke="#fff" strokeOpacity=".25" filter="url(#w-sketch)">
        <rect x="120" y="120" width="360" height="220" rx="14" />
        <rect x="1180" y="90" width="300" height="160" rx="14" />
        <path d="M150 300 L210 250 L270 270 L330 200 L400 230 L450 170" fill="none" stroke="#ff3b3b" strokeOpacity=".7" strokeWidth="2" />
      </g>
      <circle cx="300" cy="230" r="70" fill="none" stroke="#e50914" strokeOpacity=".5" strokeWidth="14" strokeDasharray="260 440" />
      <style>{`@keyframes w-rise{from{transform:scaleY(.05);opacity:0}to{transform:scaleY(1);opacity:1}}`}</style>
    </svg>
  );
}

/* 02 · Accenture: an isometric enterprise city migrating to the cloud. */
function Enterprise() {
  const iso = (x: number, y: number, h: number, w = 60) => {
    const top = `${x},${y - h} ${x + w},${y - h - w / 2} ${x + 2 * w},${y - h} ${x + w},${y - h + w / 2}`;
    const left = `${x},${y - h} ${x + w},${y - h + w / 2} ${x + w},${y + w / 2} ${x},${y}`;
    const right = `${x + w},${y - h + w / 2} ${x + 2 * w},${y - h} ${x + 2 * w},${y} ${x + w},${y + w / 2}`;
    return { top, left, right };
  };
  const towers = [
    [180, 720, 260], [330, 780, 160], [470, 700, 340], [640, 790, 210], [820, 720, 400], [1000, 800, 180], [1150, 720, 300], [1320, 790, 220],
  ];
  return (
    <svg className={common} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <rect width="1600" height="900" fill="#060606" />
      <circle cx="1180" cy="170" r="260" fill="url(#w-glow)" opacity=".5" />
      {towers.map(([x, y, h], i) => {
        const p = iso(x, y, h);
        return (
          <g key={i} filter="url(#w-sketch)">
            <polygon points={p.left} fill="#111" stroke="#fff" strokeOpacity=".18" />
            <polygon points={p.left} fill="url(#w-hatch-w)" />
            <polygon points={p.right} fill="#0b0b0b" stroke="#fff" strokeOpacity=".12" />
            <polygon points={p.right} fill="url(#w-hatch)" />
            <polygon points={p.top} fill="#1c1c1c" stroke="#e50914" strokeOpacity=".6" />
            {Array.from({ length: Math.floor(h / 40) }).map((_, k) => (
              <line key={k} x1={x + 8} y1={y - h + 30 + k * 40} x2={x + 52} y2={y - h + 52 + k * 40} stroke="#e50914" strokeOpacity={k % 3 === 0 ? 0.8 : 0.15} strokeWidth="2" />
            ))}
          </g>
        );
      })}
      {/* Migration arcs to the cloud */}
      <g fill="none" stroke="#e50914" strokeWidth="1.5">
        <path d="M530 360 C 640 200, 900 140, 1100 190" className="dash-flow" strokeOpacity=".8" />
        <path d="M880 320 C 940 230, 1020 200, 1130 210" className="dash-flow" strokeOpacity=".6" />
        <path d="M1210 420 C 1220 330, 1200 260, 1180 230" className="dash-flow" strokeOpacity=".5" />
      </g>
      <path
        d="M1080 230 a50 50 0 0 1 40-70 a70 70 0 0 1 130 10 a45 45 0 0 1 20 88 Z"
        fill="#e50914"
        fillOpacity=".08"
        stroke="#ff3b3b"
        strokeWidth="2"
      />
    </svg>
  );
}

/* 03 · ASU: a desert horizon at dusk, the sun sliced by scanlines. */
function Campus() {
  return (
    <svg className={common} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <linearGradient id="w-sky" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#050505" />
        <stop offset=".75" stopColor="#2a0204" />
        <stop offset="1" stopColor="#4a0306" />
      </linearGradient>
      <rect width="1600" height="900" fill="url(#w-sky)" />
      <g>
        <circle cx="800" cy="560" r="230" fill="url(#w-red)" opacity=".9" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x="560" y={470 + i * 16} width="480" height={2 + i * 1.4} fill="#120102" />
        ))}
      </g>
      <g filter="url(#w-sketch)">
        <path d="M0 600 L160 560 L260 585 L380 520 L470 548 L560 500 L700 590 L900 600 L1040 540 L1130 520 L1220 560 L1360 500 L1480 560 L1600 540 L1600 640 L0 640 Z" fill="#090909" stroke="#ff3b3b" strokeOpacity=".5" />
        <path d="M0 600 L160 560 L260 585 L380 520 L470 548 L560 500 L700 590 L900 600 L1040 540 L1130 520 L1220 560 L1360 500 L1480 560 L1600 540 L1600 640 L0 640 Z" fill="url(#w-hatch)" />
        {/* Saguaro sketches */}
        {[[220, 640, 1], [1340, 640, 1.3], [1460, 640, 0.8]].map(([x, y, k], i) => (
          <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 0 V-120 M0 -70 H-22 V-100 M0 -55 H20 V-90" fill="none" stroke="#ff3b3b" strokeOpacity=".7" strokeWidth="9" strokeLinecap="round" />
        ))}
      </g>
      <path d="M0 640 L1600 640 L1600 900 L0 900 Z" fill="#050505" />
      <Floor y={640} opacity={0.45} />
      {/* A few stars */}
      {[[120, 80], [340, 160], [520, 60], [1100, 120], [1300, 70], [1460, 190], [900, 40]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="#fff" opacity=".5" style={{ animation: `w-twinkle 3s ${i * 0.4}s ease-in-out infinite` }} />
      ))}
      <style>{`@keyframes w-twinkle{0%,100%{opacity:.15}50%{opacity:.7}}`}</style>
    </svg>
  );
}

/* 04 · XTRIUM: a neural network fed by streams of scraped records. */
function AI() {
  const layers = [5, 8, 8, 6, 3];
  const nodes = layers.map((n, li) =>
    Array.from({ length: n }).map((_, k) => ({ x: 700 + li * 190, y: 450 + (k - (n - 1) / 2) * 78 })),
  );
  const edges: string[] = [];
  for (let l = 0; l < nodes.length - 1; l++)
    for (const a of nodes[l]) for (const b of nodes[l + 1]) edges.push(`M${a.x} ${a.y}L${b.x} ${b.y}`);
  return (
    <svg className={common} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <rect width="1600" height="900" fill="#060606" />
      <circle cx="1080" cy="450" r="380" fill="url(#w-glow)" opacity=".35" />
      <path d={edges.join('')} stroke="#fff" strokeOpacity=".06" />
      <path d={edges.filter((_, i) => i % 7 === 0).join('')} stroke="#e50914" strokeOpacity=".55" className="dash-flow" fill="none" />
      {nodes.flat().map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="9" fill="#0b0b0b" stroke="#e50914" strokeOpacity=".8" />
          <circle cx={n.x} cy={n.y} r="3" fill={i % 4 === 0 ? '#ff3b3b' : '#fff'} opacity=".8" style={{ animation: `w-twinkle 2.4s ${(i % 9) * 0.2}s ease-in-out infinite` }} />
        </g>
      ))}
      {/* Incoming record streams */}
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={i} style={{ animation: `w-feed ${4 + (i % 3)}s ${-i * 0.7}s linear infinite` }}>
          {Array.from({ length: 6 }).map((__, k) => (
            <rect key={k} x={k * 46} y={250 + i * 66} width="34" height="10" rx="2" fill="#e50914" fillOpacity={0.15 + (k % 3) * 0.12} />
          ))}
        </g>
      ))}
      <style>{`@keyframes w-feed{from{transform:translateX(-320px)}to{transform:translateX(600px);opacity:0}} @keyframes w-twinkle{0%,100%{opacity:.2}50%{opacity:1}}`}</style>
    </svg>
  );
}

/* 05 · LA County DHS: clinical telemetry, hex cells and a heartbeat trace. */
function Health() {
  const ecg = 'M0 450 L300 450 L340 450 L360 410 L380 450 L420 450 L440 300 L470 600 L500 380 L520 450 L600 450 L640 430 L680 450 L1000 450 L1040 450 L1060 410 L1080 450 L1120 450 L1140 300 L1170 600 L1200 380 L1220 450 L1300 450 L1340 430 L1380 450 L1600 450';
  return (
    <svg className={common} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <rect width="1600" height="900" fill="#060606" />
      <rect width="1600" height="900" fill="url(#w-hex)" />
      <circle cx="1240" cy="300" r="320" fill="url(#w-glow)" opacity=".35" />
      {/* Medical cross built from data blocks */}
      <g transform="translate(1180 180)" opacity=".85" filter="url(#w-sketch)">
        {[
          [1, 0], [1, 1], [0, 1], [2, 1], [1, 2],
        ].map(([cx, cy], i) => (
          <g key={i} transform={`translate(${cx * 72} ${cy * 72})`}>
            <rect width="66" height="66" rx="8" fill="#e50914" fillOpacity={i === 1 ? 0.35 : 0.12} stroke="#ff3b3b" strokeOpacity=".6" />
            {Array.from({ length: 3 }).map((_, k) => (
              <rect key={k} x="12" y={14 + k * 15} width={42 - k * 10} height="4" rx="2" fill="#fff" fillOpacity=".25" />
            ))}
          </g>
        ))}
      </g>
      <path d={ecg} fill="none" stroke="#e50914" strokeOpacity=".2" strokeWidth="2" />
      <path d={ecg} fill="none" stroke="#ff3b3b" strokeWidth="3" strokeLinecap="round" strokeDasharray="420 2400" style={{ animation: 'w-ecg 3.2s linear infinite', filter: 'drop-shadow(0 0 6px #e50914)' }} />
      <g fill="#fff" fillOpacity=".35" fontFamily="JetBrains Mono, monospace" fontSize="14">
        <text x="120" y="760">834 · 999 · 277CA · 835</text>
        <text x="120" y="790">BRONZE → SILVER → GOLD</text>
      </g>
      <style>{`@keyframes w-ecg{from{stroke-dashoffset:420}to{stroke-dashoffset:-2400}}`}</style>
    </svg>
  );
}

/* Disney: a pencil-sketched comic city at night, a caped hero on the tallest
   roof, searchlights and a red web of data between the rooftops. Original art;
   no studio characters or logos. */
function Cinema() {
  const sky = [
    [0, 640], [70, 600], [70, 520], [130, 520], [130, 580], [190, 580], [190, 460], [230, 430], [270, 460], [270, 600], [330, 600], [330, 500], [400, 500], [400, 560], [470, 560], [470, 400], [520, 380], [570, 400], [570, 590],
    [640, 590], [640, 470], [700, 470], [700, 540], [760, 540], [760, 350], [840, 350], [840, 560], [900, 560], [900, 480], [980, 480], [980, 600], [1040, 600], [1040, 420], [1100, 420], [1100, 520], [1160, 520], [1160, 380], [1200, 360], [1240, 380], [1240, 580], [1310, 580], [1310, 470], [1380, 470], [1380, 540], [1450, 540], [1450, 440], [1520, 440], [1520, 600], [1600, 600], [1600, 900], [0, 900],
  ];
  const roofs = [[230, 430], [520, 380], [800, 350], [1070, 420], [1200, 360], [1485, 440], [365, 500], [670, 470], [940, 480]];
  const web: string[] = [];
  roofs.forEach((a, i) => roofs.slice(i + 1).forEach((b) => Math.abs(a[0] - b[0]) < 420 && web.push(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`)));
  const skyPts = sky.map((p) => p.join(',')).join(' ');
  return (
    <svg className={common} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <linearGradient id="w-night" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#030303" />
        <stop offset="1" stopColor="#2a0204" />
      </linearGradient>
      <linearGradient id="w-beam" x1="0" x2="0" y1="1" y2="0">
        <stop offset="0" stopColor="#ff4d4d" stopOpacity=".45" />
        <stop offset="1" stopColor="#ff4d4d" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="w-cape" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#ff2a35" />
        <stop offset="1" stopColor="#5a0006" />
      </linearGradient>
      <rect width="1600" height="900" fill="url(#w-night)" />
      {/* Big moon disc with sketch hatching */}
      <g filter="url(#w-sketch)">
        <circle cx="800" cy="250" r="190" fill="#140103" stroke="#ff3b3b" strokeOpacity=".55" strokeWidth="2" />
        <circle cx="800" cy="250" r="190" fill="url(#w-hatch)" />
        <circle cx="800" cy="250" r="160" fill="none" stroke="#ff3b3b" strokeOpacity=".2" />
      </g>
      <rect width="1600" height="900" fill="url(#w-halftone)" opacity=".4" style={{ maskImage: 'linear-gradient(to bottom, transparent 30%, black)' }} />
      {[380, 1260].map((x, i) => (
        <g key={x} style={{ transformOrigin: `${x}px 640px`, animation: `w-sweep ${7 + i * 1.5}s ${-i * 2}s ease-in-out infinite alternate` }}>
          <polygon points={`${x - 10},640 ${x + 10},640 ${x + 130},-40 ${x - 130},-40`} fill="url(#w-beam)" />
        </g>
      ))}
      <path d={web.join('')} stroke="#e50914" strokeOpacity=".55" strokeWidth="1.2" fill="none" className="dash-flow" />
      {/* Skyline: solid, then hatching, then two loose pencil outlines */}
      <polygon points={skyPts} fill="#080808" />
      <polygon points={skyPts} fill="url(#w-hatch)" opacity=".8" />
      <g filter="url(#w-sketch)" fill="none" strokeLinejoin="round">
        <polygon points={skyPts} stroke="#ff3b3b" strokeOpacity=".7" strokeWidth="1.6" />
        <polygon points={skyPts} stroke="#fff" strokeOpacity=".25" strokeWidth="1" transform="translate(3 -2)" />
      </g>
      {/* Hero on the tallest roof, cape catching the wind */}
      <g transform="translate(800 350)" filter="url(#w-sketch)">
        <path d="M-17 -128 C -8 -80 30 -30 120 -14 C 96 -50 70 -96 17 -128 Z" fill="url(#w-cape)" stroke="#ff8080" strokeWidth="1.2" style={{ transformOrigin: '0 -128px', animation: 'w-cape 3.2s ease-in-out infinite alternate' }} />
        <circle cx="0" cy="-146" r="14" fill="#060606" stroke="#ff3b3b" strokeWidth="1.5" />
        <path d="M-20 -130 L20 -130 L28 -76 L18 -74 L15 0 L4 0 L1 -58 L-1 -58 L-4 0 L-15 0 L-18 -74 L-28 -76 Z" fill="#060606" stroke="#ff3b3b" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M-12 -112 L0 -100 L12 -112" fill="none" stroke="#ff3b3b" strokeWidth="2" />
        <ellipse cx="0" cy="2" rx="60" ry="6" fill="#e50914" opacity=".25" />
      </g>
      {roofs.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#ff3b3b" style={{ animation: `w-twinkle 2s ${i * 0.3}s ease-in-out infinite` }} />
      ))}
      {Array.from({ length: 70 }).map((_, i) => {
        const x = 80 + ((i * 137) % 1440);
        const y = 560 + ((i * 53) % 260);
        return <rect key={i} x={x} y={y} width="6" height="9" fill={i % 5 ? '#fff' : '#e50914'} opacity={i % 3 ? 0.12 : 0.4} />;
      })}
      {/* Comic speed lines from the corners */}
      <g stroke="#fff" strokeOpacity=".06" filter="url(#w-sketch)">
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1={i < 9 ? 0 : 1600} y1={i * 50} x2={800} y2={250} />
        ))}
      </g>
      <g transform="translate(0 830)">
        <rect width="1600" height="70" fill="#0a0a0a" />
        <g style={{ animation: 'w-film 12s linear infinite' }}>
          {Array.from({ length: 60 }).map((_, i) => (
            <rect key={i} x={i * 56} y="10" width="28" height="12" rx="3" fill="#fff" fillOpacity=".12" />
          ))}
          {Array.from({ length: 60 }).map((_, i) => (
            <rect key={`b${i}`} x={i * 56} y="48" width="28" height="12" rx="3" fill="#fff" fillOpacity=".12" />
          ))}
        </g>
      </g>
      <style>{`@keyframes w-sweep{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}} @keyframes w-twinkle{0%,100%{opacity:.3}50%{opacity:1}} @keyframes w-film{to{transform:translateX(-560px)}} @keyframes w-cape{from{transform:skewY(0deg) scaleX(1)}to{transform:skewY(-6deg) scaleX(1.08)}}`}</style>
    </svg>
  );
}

const map: Record<WorldKind, () => React.ReactElement> = {
  insight: Insight,
  enterprise: Enterprise,
  campus: Campus,
  ai: AI,
  health: Health,
  cinema: Cinema,
};

export function World({ kind }: { kind: WorldKind }) {
  const C = map[kind];
  return <C />;
}
