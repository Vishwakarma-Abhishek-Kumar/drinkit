import { memo, useId, type ReactNode } from 'react';
import type { ProductVisual } from '@/types';
import { BrandLogo, type LogoKey } from './BrandLogo';

interface Props {
  visual: ProductVisual;
  alt: string;
  className?: string;
  /** Render a soft floor shadow under the pack. */
  shadow?: boolean;
}

const FONT = "'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";

/** Pick a font size that keeps `text` inside `maxWidth`; squeeze glyphs if needed. */
function fit(text: string, maxWidth: number, max: number, min = 6.5) {
  const ideal = maxWidth / Math.max(1, text.length * 0.62);
  const size = Math.min(max, ideal);
  if (size >= min) return { fontSize: size };
  return { fontSize: min, textLength: maxWidth, lengthAdjust: 'spacingAndGlyphs' as const };
}

const SCRIPT = "'Brush Script MT', 'Segoe Script', 'Lucida Handwriting', Georgia, serif";
const CONDENSED = "'Arial Narrow', 'Roboto Condensed', Impact, sans-serif";

function Label({ x, y, text, width, max, color, weight = 800, spacing = 0, font = 'sans' }: {
  x: number; y: number; text: string; width: number; max: number; color: string; weight?: number; spacing?: number; font?: ProductVisual['font'];
}) {
  const family = font === 'script' ? SCRIPT : font === 'condensed' ? CONDENSED : FONT;
  const scale = font === 'script' ? 1.25 : font === 'condensed' ? 1.15 : 1;
  const fitted = fit(text, width, max * scale);
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={color}
      fontFamily={family}
      fontWeight={font === 'script' ? 700 : weight}
      fontStyle={font === 'script' ? 'italic' : undefined}
      letterSpacing={font === 'condensed' ? 0.2 : spacing}
      stroke={font === 'script' ? color : undefined}
      strokeWidth={font === 'script' ? 0.4 : undefined}
      {...fitted}
    >
      {text}
    </text>
  );
}

/** Brand-signature graphic, centred on (cx, cy) with radius r. */
function Motif({ kind, cx, cy, r, color }: { kind: NonNullable<ProductVisual['motif']>; cx: number; cy: number; r: number; color: string }) {
  switch (kind) {
    case 'ribbon':
      return <path d={`M${cx - r * 1.9} ${cy + r * 0.55} C${cx - r * 0.6} ${cy - r * 0.2} ${cx + r * 0.4} ${cy + r * 1.1} ${cx + r * 1.9} ${cy + r * 0.2} L${cx + r * 1.9} ${cy + r * 0.45} C${cx + r * 0.4} ${cy + r * 1.35} ${cx - r * 0.6} ${cy + r * 0.05} ${cx - r * 1.9} ${cy + r * 0.8} Z`} fill={color} />;
    case 'globe':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill="#fff" />
          <path d={`M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} C${cx + r * 0.3} ${cy - r * 0.45} ${cx - r * 0.3} ${cy + r * 0.1} ${cx - r} ${cy} Z`} fill="#E32934" />
          <path d={`M${cx - r} ${cy + r * 0.15} C${cx - r * 0.3} ${cy + r * 0.3} ${cx + r * 0.3} ${cy - r * 0.25} ${cx + r} ${cy + r * 0.05} A${r} ${r} 0 0 1 ${cx - r} ${cy + r * 0.15} Z`} fill="#004B93" />
        </g>
      );
    case 'sun':
      return <circle cx={cx} cy={cy} r={r} fill={color} />;
    case 'claw':
      return (
        <g fill={color}>
          {[-0.55, 0, 0.55].map((o, i) => (
            <path key={i} d={`M${cx + o * r - r * 0.12} ${cy - r} l${r * 0.24} 0 l${-r * 0.08} ${r * 0.5} l${r * 0.1} ${-r * 0.05} l${-r * 0.1} ${r * 1.55} l${-r * 0.06} ${-r * 0.9} l${-r * 0.1} ${r * 0.05} Z`} />
          ))}
        </g>
      );
    case 'leaf':
      return (
        <g fill={color}>
          <path d={`M${cx} ${cy} C${cx - r} ${cy - r * 0.2} ${cx - r * 0.6} ${cy - r} ${cx} ${cy - r} C${cx + r * 0.1} ${cy - r * 0.5} ${cx + r * 0.1} ${cy - r * 0.3} ${cx} ${cy} Z`} />
          <path d={`M${cx} ${cy} C${cx + r} ${cy - r * 0.1} ${cx + r * 0.7} ${cy - r * 0.9} ${cx + r * 0.15} ${cy - r * 0.85} C${cx + r * 0.05} ${cy - r * 0.45} ${cx + r * 0.05} ${cy - r * 0.25} ${cx} ${cy} Z`} opacity={0.8} />
        </g>
      );
    case 'drop':
      return <path d={`M${cx} ${cy - r} C${cx + r * 0.2} ${cy - r * 0.5} ${cx + r * 0.75} ${cy} ${cx + r * 0.75} ${cy + r * 0.35} A${r * 0.75} ${r * 0.75} 0 0 1 ${cx - r * 0.75} ${cy + r * 0.35} C${cx - r * 0.75} ${cy} ${cx - r * 0.2} ${cy - r * 0.5} ${cx} ${cy - r} Z`} fill={color} />;
    case 'bolt':
      return <path d={`M${cx + r * 0.2} ${cy - r} L${cx - r * 0.55} ${cy + r * 0.15} L${cx - r * 0.05} ${cy + r * 0.15} L${cx - r * 0.25} ${cy + r} L${cx + r * 0.6} ${cy - r * 0.2} L${cx + r * 0.08} ${cy - r * 0.2} Z`} fill={color} />;
    case 'fruit':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={color} />
          <circle cx={cx - r * 0.35} cy={cy - r * 0.35} r={r * 0.28} fill="#fff" opacity={0.45} />
          <path d={`M${cx} ${cy - r} q${r * 0.5} ${-r * 0.6} ${r * 0.9} ${-r * 0.3} q${-r * 0.5} ${r * 0.25} ${-r * 0.9} ${r * 0.3} Z`} fill="#3E9B3A" />
        </g>
      );
    case 'bean':
      return (
        <g>
          <ellipse cx={cx} cy={cy} rx={r * 0.62} ry={r} fill={color} transform={`rotate(25 ${cx} ${cy})`} />
          <path d={`M${cx - r * 0.25} ${cy - r * 0.85} C${cx + r * 0.25} ${cy - r * 0.3} ${cx - r * 0.25} ${cy + r * 0.3} ${cx + r * 0.25} ${cy + r * 0.85}`} stroke="#000" strokeOpacity={0.35} strokeWidth={r * 0.12} fill="none" transform={`rotate(25 ${cx} ${cy})`} />
        </g>
      );
    case 'stripes':
      return (
        <g stroke={color} strokeWidth={r * 0.22} opacity={0.9}>
          {[-1, 0, 1].map((o) => (
            <line key={o} x1={cx - r * 1.4} y1={cy + o * r * 0.55 + r * 0.4} x2={cx + r * 1.4} y2={cy + o * r * 0.55 - r * 0.4} />
          ))}
        </g>
      );
  }
}

/* ---------------------------- colour helpers ---------------------------- */

function mix(hex: string, target: string, t: number) {
  const a = hex.replace('#', '');
  const b = target.replace('#', '');
  const ch = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16);
  const out = [0, 2, 4].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * t));
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
const lighten = (h: string, t: number) => mix(h, '#ffffff', t);
const darken = (h: string, t: number) => mix(h, '#000000', t);

/** Fixed condensation pattern (deterministic so SSR/hydration and memo stay stable). */
const DROPS = [
  [0.12, 0.22, 1.6], [0.3, 0.3, 1.1], [0.78, 0.26, 1.4], [0.9, 0.4, 1], [0.18, 0.48, 1.2], [0.86, 0.6, 1.7],
  [0.1, 0.7, 1.3], [0.26, 0.82, 1], [0.74, 0.84, 1.2], [0.92, 0.78, 0.9], [0.5, 0.92, 1.1], [0.6, 0.18, 0.9],
];

function Droplets({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      {DROPS.map(([fx, fy, r], i) => (
        <g key={i}>
          <ellipse cx={x + fx * w} cy={y + fy * h + r * 0.35} rx={r} ry={r * 1.2} fill="#000" opacity={0.12} />
          <ellipse cx={x + fx * w} cy={y + fy * h} rx={r} ry={r * 1.2} fill="#fff" opacity={0.55} />
          <circle cx={x + fx * w - r * 0.35} cy={y + fy * h - r * 0.4} r={r * 0.35} fill="#fff" opacity={0.95} />
        </g>
      ))}
    </g>
  );
}


/* ------------------------- real bottle silhouettes ------------------------- */

type BottleKind = NonNullable<ProductVisual['bottle']>;
interface BottleProfile {
  /** [y, half-width] from the neck lip down to the base. */
  pts: [number, number][];
  /** Label band (top, bottom). */
  label: [number, number];
  capH: number;
  ribs?: number[];
  grip?: [number, number];
}

const BOTTLES: Record<BottleKind, BottleProfile> = {
  // generic carbonated PET (Sprite, Fanta, Limca…)
  standard: { pts: [[38, 9], [50, 9], [60, 16], [72, 27], [86, 31], [148, 31], [156, 29], [164, 31], [178, 30]], label: [96, 140], capH: 18 },
  // hourglass contour bottle (Coca-Cola, Thums Up)
  contour: { pts: [[38, 8.5], [52, 8.5], [66, 18], [80, 26], [92, 28], [104, 24], [116, 27], [132, 31], [146, 30], [156, 26], [166, 29], [178, 28]], label: [108, 138], capH: 18 },
  // PepsiCo grip bottle (Pepsi, Mountain Dew, 7UP, Mirinda)
  swirl: { pts: [[38, 9], [50, 9], [62, 18], [76, 28], [92, 32], [108, 30], [122, 26], [136, 30], [158, 32], [178, 30]], label: [90, 122], capH: 18, grip: [124, 138] },
  // tall ribbed water bottle (Bisleri, Kinley, Aquafina)
  water: { pts: [[34, 8], [46, 8], [56, 14], [68, 23], [82, 27], [96, 27], [104, 25], [112, 27], [160, 27], [170, 26], [178, 26]], label: [114, 146], capH: 16, ribs: [88, 98, 152, 160, 168] },
  // wide-mouth sports bottle with pinched grip (Gatorade, Powerade)
  sport: { pts: [[36, 12.5], [46, 12.5], [56, 22], [70, 30], [100, 30], [112, 25], [130, 25], [142, 31], [170, 31], [178, 29]], label: [70, 104], capH: 16, ribs: [116, 121, 126] },
  // short wide-mouth dairy bottle (Amul Kool)
  squat: { pts: [[66, 12.5], [76, 12.5], [86, 24], [98, 32], [170, 32], [178, 30]], label: [108, 154], capH: 16 },
  // small curvy energy bottle (Sting)
  sting: { pts: [[48, 8], [60, 8], [72, 18], [88, 26], [104, 23], [120, 27], [164, 27], [178, 25]], label: [118, 156], capH: 16 },
  // broad-shoulder juice bottle (Maaza)
  juice: { pts: [[40, 10], [50, 10], [58, 22], [68, 31], [80, 33], [170, 33], [178, 31]], label: [96, 144], capH: 18 },
  // long-neck glass bottle (Coolberg)
  longneck: { pts: [[30, 7.5], [56, 8.5], [72, 14], [88, 25], [98, 27], [178, 27]], label: [116, 158], capH: 10 },
  // rounded iced-tea bottle (Lipton) / protein shakes
  tea: { pts: [[42, 10.5], [52, 10.5], [62, 20], [76, 29], [92, 31], [160, 31], [178, 29]], label: [98, 150], capH: 17 },
};

/** Mirror a half-width profile into a smooth closed outline. */
function bottlePath(pts: [number, number][]) {
  const last = pts[pts.length - 1];
  const right = pts.map(([y, w]) => [100 + w, y] as [number, number]);
  const base: [number, number][] = [[100 + last[1] * 0.72, last[0] + 0.01], [100 - last[1] * 0.72, last[0] + 0.01]];
  const left = [...pts].reverse().map(([y, w]) => [100 - w, y] as [number, number]);
  const seq = [...right, ...base, ...left];
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${seq[0][0]} ${seq[0][1]} L${mid(seq[0], seq[1]).join(' ')}`;
  for (let i = 1; i < seq.length - 1; i++) d += ` Q${seq[i][0]} ${seq[i][1]} ${mid(seq[i], seq[i + 1]).join(' ')}`;
  return `${d} L${seq[seq.length - 1][0]} ${seq[seq.length - 1][1]} Z`;
}

const halfWidthAt = (pts: [number, number][], y: number) => {
  for (let i = 0; i < pts.length - 1; i++) {
    const [y0, w0] = pts[i];
    const [y1, w1] = pts[i + 1];
    if (y >= y0 && y <= y1) return w0 + ((w1 - w0) * (y - y0)) / (y1 - y0 || 1);
  }
  return pts[pts.length - 1][1];
};

/**
 * Vector pack-shot renderer. Each product supplies its packaging shape and brand colours;
 * the renderer adds studio lighting (cylindrical shading, specular highlights, rims,
 * condensation, soft floor shadow) so packs read like product photography.
 */
function ProductImageBase({ visual, alt, className, shadow = true }: Props) {
  const raw = useId();
  const id = raw.replace(/[^a-zA-Z0-9]/g, '');
  const { shape, body, accent, text, liquid = '#ffffff', cap = '#d0d4da', sub, font, motif, motifColor } = visual;
  const mColor = motifColor ?? accent;
  const m = (cx: number, cy: number, r: number) => (motif ? <Motif kind={motif} cx={cx} cy={cy} r={r} color={mColor} /> : null);
  const label = visual.label ?? '';
  const logo = visual.logo as LogoKey | undefined;
  const u = (name: string) => `url(#${name}-${id})`;

  const defs = (
    <defs>
      {/* cylindrical studio lighting overlay */}
      <linearGradient id={`cyl-${id}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity="0.55" />
        <stop offset="0.07" stopColor="#000" stopOpacity="0.22" />
        <stop offset="0.2" stopColor="#fff" stopOpacity="0.06" />
        <stop offset="0.29" stopColor="#fff" stopOpacity="0.62" />
        <stop offset="0.34" stopColor="#fff" stopOpacity="0.18" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.74" stopColor="#000" stopOpacity="0.1" />
        <stop offset="0.86" stopColor="#fff" stopOpacity="0.16" />
        <stop offset="0.93" stopColor="#000" stopOpacity="0.3" />
        <stop offset="1" stopColor="#000" stopOpacity="0.6" />
      </linearGradient>
      {/* softer version for printed paper / plastic */}
      <linearGradient id={`soft-${id}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity="0.32" />
        <stop offset="0.25" stopColor="#fff" stopOpacity="0.28" />
        <stop offset="0.4" stopColor="#fff" stopOpacity="0.04" />
        <stop offset="0.85" stopColor="#000" stopOpacity="0.08" />
        <stop offset="1" stopColor="#000" stopOpacity="0.35" />
      </linearGradient>
      <linearGradient id={`metal-${id}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#5f666e" />
        <stop offset="0.22" stopColor="#c9ced4" />
        <stop offset="0.3" stopColor="#ffffff" />
        <stop offset="0.42" stopColor="#aeb5bd" />
        <stop offset="0.7" stopColor="#d9dde1" />
        <stop offset="0.9" stopColor="#8a9199" />
        <stop offset="1" stopColor="#5a6168" />
      </linearGradient>
      <radialGradient id={`lid-${id}`} cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.5" stopColor="#c4cad0" />
        <stop offset="1" stopColor="#7d848c" />
      </radialGradient>
      <linearGradient id={`body-${id}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={lighten(body, 0.12)} />
        <stop offset="0.55" stopColor={body} />
        <stop offset="1" stopColor={darken(body, 0.18)} />
      </linearGradient>
      <linearGradient id={`liquid-${id}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={lighten(liquid, 0.15)} />
        <stop offset="1" stopColor={darken(liquid, 0.15)} />
      </linearGradient>
      <linearGradient id={`cap-${id}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={darken(cap, 0.35)} />
        <stop offset="0.3" stopColor={lighten(cap, 0.35)} />
        <stop offset="0.55" stopColor={cap} />
        <stop offset="1" stopColor={darken(cap, 0.4)} />
      </linearGradient>
      <linearGradient id={`side-${id}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={darken(body, 0.18)} />
        <stop offset="1" stopColor={darken(body, 0.38)} />
      </linearGradient>
      <linearGradient id={`front-${id}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor={lighten(body, 0.06)} />
        <stop offset="0.7" stopColor={body} />
        <stop offset="1" stopColor={darken(body, 0.08)} />
      </linearGradient>
      <radialGradient id={`puff-${id}`} cx="0.38" cy="0.35" r="0.7">
        <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
        <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.28" />
      </radialGradient>
      <filter id={`blur-${id}`} x="-30%" y="-200%" width="160%" height="500%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
    </defs>
  );

  const capRidges = (x: number, y: number, w: number, h: number, n: number) =>
    Array.from({ length: n }, (_, i) => (
      <rect key={i} x={x + ((i + 0.5) * w) / n - 0.5} y={y + 1.5} width={1} height={h - 3} fill="#000" opacity={0.16} />
    ));

  let art: ReactNode = null;

  switch (shape) {
    case 'can': {
      const outline = 'M62 52 C62 45 67 42 69 36 L131 36 C133 42 138 45 138 52 L138 164 C138 169 135 172 131 175 L69 175 C65 172 62 169 62 164 Z';
      art = (
        <>
          <clipPath id={`clip-${id}`}><path d={outline} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={60} y={30} width={80} height={150} fill={u('body')} />
            <path d="M58 124 Q100 104 142 124 L142 136 Q100 116 58 136 Z" fill={accent} opacity={0.92} />
            {!logo && m(100, 86, 18)}
            {logo ? <BrandLogo kind={logo} cx={100} cy={sub ? 88 - 8 : 94 - 5} w={66} c={text} a={accent} b={body} /> : <Label x={100} y={sub ? 88 : 94} text={label} font={font} width={66} max={19} color={text} />}
            {sub && <Label x={100} y={102} text={sub} width={60} max={7.5} color={text} weight={700} spacing={0.6} />}
            <rect x={60} y={30} width={80} height={17} fill={u('metal')} />
            <rect x={60} y={166} width={80} height={12} fill={u('metal')} />
            <rect x={60} y={30} width={80} height={150} fill={u('cyl')} />
            <Droplets x={64} y={52} w={72} h={110} />
          </g>
          <ellipse cx={100} cy={36} rx={31} ry={5.8} fill={u('lid')} />
          <ellipse cx={100} cy={36.4} rx={26} ry={4.2} fill="none" stroke="#7c838b" strokeWidth={1} />
          <path d="M94 34.5 h12 a2 2 0 0 1 0 4 h-12 a2 2 0 0 1 0 -4 Z" fill="#9aa1a8" stroke="#6f767e" strokeWidth={0.5} />
          <circle cx={103} cy={36.5} r={1.2} fill="#5f666e" />
        </>
      );
      break;
    }
    case 'slimcan': {
      const outline = 'M74 30 C74 25 77 23 79 20 L121 20 C123 23 126 25 126 30 L126 170 C126 174 124 176 120 178 L80 178 C76 176 74 174 74 170 Z';
      art = (
        <>
          <clipPath id={`clip-${id}`}><path d={outline} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={70} y={16} width={60} height={166} fill={u('body')} />
            <rect x={70} y={70} width={60} height={56} fill={accent} />
            <path d="M70 126 L100 112 L130 126 L130 134 L100 120 L70 134 Z" fill={accent} opacity={0.6} />
            {!logo && m(100, 98, 15)}
            {logo ? <BrandLogo kind={logo} cx={100} cy={sub ? 96 - 8 : 102 - 5} w={46} c={text} a={accent} b={body} /> : <Label x={100} y={sub ? 96 : 102} text={label} font={font} width={46} max={14} color={text} />}
            {sub && <Label x={100} y={110} text={sub} width={44} max={6.5} color={text} weight={700} spacing={0.4} />}
            <rect x={70} y={16} width={60} height={14} fill={u('metal')} />
            <rect x={70} y={170} width={60} height={10} fill={u('metal')} />
            <rect x={70} y={16} width={60} height={166} fill={u('cyl')} />
            <Droplets x={76} y={36} w={48} h={128} />
          </g>
          <ellipse cx={100} cy={20} rx={21} ry={4} fill={u('lid')} />
          <ellipse cx={100} cy={20.3} rx={17} ry={2.9} fill="none" stroke="#7c838b" strokeWidth={0.8} />
          <path d="M95 18.8 h10 a1.6 1.6 0 0 1 0 3.2 h-10 a1.6 1.6 0 0 1 0 -3.2 Z" fill="#9aa1a8" stroke="#6f767e" strokeWidth={0.4} />
        </>
      );
      break;
    }
    case 'pet': {
      const prof = BOTTLES[visual.bottle ?? 'standard'];
      const bottle = bottlePath(prof.pts);
      const [lt, lb] = prof.label;
      const neckY = prof.pts[0][0];
      const neckW = prof.pts[0][1];
      const maxW = Math.max(...prof.pts.map((p) => p[1]));
      const minLabelW = Math.min(halfWidthAt(prof.pts, lt), halfWidthAt(prof.pts, (lt + lb) / 2), halfWidthAt(prof.pts, lb));
      const lc = (lt + lb) / 2;
      const liquidTop = Math.max(neckY + 18, prof.pts[2][0]);
      const lum = (() => { const h = liquid.replace('#', ''); const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; })();
      const transparent = lum > 0.85;
      const sag = 4;
      const glassy = visual.bottle === 'longneck';
      art = (
        <>
          <clipPath id={`clip-${id}`}><path d={bottle} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={50} y={neckY} width={100} height={150} fill={glassy ? '#dfe8e4' : '#eef6fb'} opacity={0.6} />
            <rect x={50} y={liquidTop} width={100} height={180 - liquidTop} fill={u('liquid')} opacity={transparent ? 0.55 : 0.95} />
            <ellipse cx={100} cy={liquidTop} rx={halfWidthAt(prof.pts, liquidTop) - 1} ry={1.8} fill={lighten(liquid, 0.45)} opacity={0.85} />
            {prof.ribs?.map((y) => (
              <path key={y} d={`M${100 - maxW} ${y} Q100 ${y + 3} ${100 + maxW} ${y}`} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.4} fill="none" />
            ))}
            {prof.grip && (
              <g stroke="#000" strokeOpacity={0.12} strokeWidth={1.2} fill="none">
                {[0, 1, 2, 3].map((k) => (
                  <path key={k} d={`M${70 + k * 18} ${prof.grip![0]} q8 ${(prof.grip![1] - prof.grip![0]) / 2} 0 ${prof.grip![1] - prof.grip![0]}`} />
                ))}
              </g>
            )}
            <path d={`M50 ${lt} Q100 ${lt + sag} 150 ${lt} L150 ${lb} Q100 ${lb + sag} 50 ${lb} Z`} fill={u('front')} />
            <path d={`M50 ${lb - 5} Q100 ${lb - 5 + sag} 150 ${lb - 5} L150 ${lb} Q100 ${lb + sag} 50 ${lb} Z`} fill={accent} />
            <path d={`M50 ${lt} Q100 ${lt + sag} 150 ${lt} L150 ${lt + 3} Q100 ${lt + 3 + sag} 50 ${lt + 3} Z`} fill={accent} opacity={0.85} />
            {!logo && m(100, lc, Math.min(13, minLabelW * 0.45))}
            {logo ? <BrandLogo kind={logo} cx={100} cy={sub ? lc + 1 - 8 : lc + 5 - 5} w={minLabelW * 2 - 8} c={text} a={accent} b={body} /> : <Label x={100} y={sub ? lc + 1 : lc + 5} text={label} font={font} width={minLabelW * 2 - 8} max={15} color={text} />}
            {sub && <Label x={100} y={lc + 12} text={sub} width={minLabelW * 2 - 10} max={6.5} color={text} weight={700} spacing={0.4} />}
            <rect x={50} y={neckY} width={100} height={150} fill={u('cyl')} opacity={0.85} transform={`translate(100 0) scale(${maxW / 50} 1) translate(-100 0)`} />
            {!glassy && <path d={`M${100 - maxW * 0.5} 178 q${maxW * 0.25} -6 ${maxW * 0.5} 0 q${maxW * 0.25} -6 ${maxW * 0.5} 0`} fill="none" stroke="#000" strokeOpacity={0.15} strokeWidth={1} />}
          </g>
          <path d={bottle} fill="none" stroke="#000" strokeOpacity={glassy ? 0.22 : 0.14} strokeWidth={1} />
          <path d={`M${100 - maxW * 0.62} ${lt - 8} C${100 - maxW * 0.62} ${lt - 18} ${100 - neckW - 2} ${neckY + 22} ${100 - neckW - 1} ${neckY + 16}`} stroke="#fff" strokeOpacity={0.8} strokeWidth={2} strokeLinecap="round" fill="none" />
          <path d={`M${100 - maxW * 0.66} ${lb + 6} L${100 - maxW * 0.66} ${Math.min(170, lb + 22)}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeLinecap="round" />
          {glassy ? (
            <>
              <rect x={100 - neckW - 1.5} y={neckY - prof.capH} width={neckW * 2 + 3} height={prof.capH} rx={1.5} fill={u('cap')} />
              {capRidges(100 - neckW - 1.5, neckY - prof.capH, neckW * 2 + 3, prof.capH, 9)}
            </>
          ) : (
            <>
              <rect x={100 - neckW - 4} y={neckY + 7} width={neckW * 2 + 8} height={3} rx={1.2} fill={u('cap')} />
              <rect x={100 - neckW - 2.5} y={neckY - prof.capH + 1} width={neckW * 2 + 5} height={prof.capH} rx={2.6} fill={u('cap')} />
              {capRidges(100 - neckW - 2.5, neckY - prof.capH + 1, neckW * 2 + 5, prof.capH, Math.round(neckW))}
              <rect x={100 - neckW - 2.5} y={neckY - prof.capH + 1} width={neckW * 2 + 5} height={3} rx={1.5} fill="#fff" opacity={0.3} />
              <rect x={100 - neckW - 2.5} y={neckY - 3} width={neckW * 2 + 5} height={2} fill="#000" opacity={0.18} />
            </>
          )}
        </>
      );
      break;
    }
    case 'glass': {
      const bottle = 'M84 58 L116 58 L116 68 C116 76 130 78 130 92 L130 164 Q130 176 119 176 L81 176 Q70 176 70 164 L70 92 C70 78 84 76 84 68 Z';
      art = (
        <>
          <clipPath id={`clip-${id}`}><path d={bottle} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={60} y={50} width={80} height={130} fill="#e6eef2" opacity={0.7} />
            <rect x={60} y={74} width={80} height={110} fill={u('liquid')} />
            <ellipse cx={100} cy={74} rx={18} ry={2} fill={lighten(liquid, 0.45)} />
            <path d="M70 100 Q100 104 130 100 L130 150 Q100 154 70 150 Z" fill={u('front')} />
            <path d="M70 146 Q100 150 130 146 L130 150 Q100 154 70 150 Z" fill={accent} opacity={0.9} />
            {!logo && m(100, 124, 12)}
            {logo ? <BrandLogo kind={logo} cx={100} cy={sub ? 124 - 8 : 128 - 5} w={52} c={text} a={accent} b={body} /> : <Label x={100} y={sub ? 124 : 128} text={label} font={font} width={52} max={13} color={text} />}
            {sub && <Label x={100} y={136} text={sub} width={50} max={6.5} color={text} weight={700} spacing={0.4} />}
            <rect x={60} y={50} width={80} height={130} fill={u('cyl')} opacity={0.9} />
            <rect x={60} y={170} width={80} height={8} fill="#000" opacity={0.18} />
          </g>
          <path d={bottle} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={1.4} />
          <path d="M78 96 L78 160" stroke="#fff" strokeOpacity={0.7} strokeWidth={2.4} strokeLinecap="round" />
          <rect x={81} y={40} width={38} height={19} rx={2.5} fill={u('cap')} />
          {capRidges(81, 40, 38, 19, 16)}
          <rect x={81} y={40} width={38} height={3} rx={1.5} fill="#fff" opacity={0.35} />
        </>
      );
      break;
    }
    case 'carton': {
      art = (
        <>
          {/* top face */}
          <polygon points="66,46 80,37 140,37 126,46" fill={lighten(body, 0.25)} />
          <polygon points="66,46 80,37 140,37 126,46" fill="#000" opacity={0.04} />
          <line x1={73} y1={41.5} x2={133} y2={41.5} stroke="#000" strokeOpacity={0.12} strokeWidth={0.8} />
          {/* side face */}
          <polygon points="126,46 140,37 140,164 126,174" fill={u('side')} />
          <polygon points="126,142 140,133 140,164 126,174" fill={darken(accent, 0.25)} />
          <line x1={133} y1={41.5} x2={133} y2={169} stroke="#000" strokeOpacity={0.1} strokeWidth={0.8} />
          {/* front face */}
          <clipPath id={`clip-${id}`}><rect x={66} y={46} width={60} height={128} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={66} y={46} width={60} height={128} fill={u('front')} />
            <path d="M66 140 Q96 126 126 142 L126 174 L66 174 Z" fill={accent} />
            {motif === 'fruit' || motif === 'leaf' ? m(94, 136, 14) : !logo && m(96, 82, 15)}
            {logo ? <BrandLogo kind={logo} cx={96} cy={sub ? 84 - 8 : 92 - 5} w={54} c={text} a={accent} b={body} /> : <Label x={96} y={sub ? 84 : 92} text={label} font={font} width={54} max={14} color={text} />}
            {sub && <Label x={96} y={98} text={sub} width={52} max={6.8} color={text} weight={700} spacing={0.4} />}
            <rect x={66} y={46} width={60} height={128} fill={u('soft')} opacity={0.5} />
            <rect x={66} y={46} width={60} height={4} fill="#000" opacity={0.08} />
            <line x1={66} y1={168} x2={126} y2={168} stroke="#000" strokeOpacity={0.1} strokeWidth={0.8} />
          </g>
          <path d="M66 46 L126 46 L126 174" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={0.8} />
          {/* screw cap */}
          <ellipse cx={110} cy={41} rx={9} ry={3.2} fill={darken(accent, 0.2)} />
          <rect x={101} y={31} width={18} height={10} rx={2} fill={accent} />
          <rect x={101} y={31} width={18} height={10} rx={2} fill={u('soft')} />
          {capRidges(101, 31, 18, 10, 8)}
          <ellipse cx={110} cy={31} rx={9} ry={2.6} fill={lighten(accent, 0.3)} />
        </>
      );
      break;
    }
    case 'minicarton': {
      art = (
        <>
          {/* straw */}
          <path d="M114 62 L114 40 L124 22" fill="none" stroke={darken(accent, 0.1)} strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M113 60 L113 41 L122.5 23" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={1.2} strokeLinecap="round" />
          <path d="M114 44 l0 -3" stroke="#000" strokeOpacity={0.25} strokeWidth={4.2} />
          <polygon points="76,66 88,58 136,58 124,66" fill={lighten(body, 0.25)} />
          <line x1={82} y1={62} x2={130} y2={62} stroke="#000" strokeOpacity={0.12} strokeWidth={0.7} />
          <polygon points="124,66 136,58 136,164 124,172" fill={u('side')} />
          <clipPath id={`clip-${id}`}><rect x={76} y={66} width={48} height={106} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={76} y={66} width={48} height={106} fill={u('front')} />
            <path d="M76 140 Q100 128 124 142 L124 172 L76 172 Z" fill={accent} />
            {!logo && m(100, 102, 12)}
            {logo ? <BrandLogo kind={logo} cx={100} cy={sub ? 98 - 8 : 106 - 5} w={42} c={text} a={accent} b={body} /> : <Label x={100} y={sub ? 98 : 106} text={label} font={font} width={42} max={11} color={text} />}
            {sub && <Label x={100} y={110} text={sub} width={42} max={6} color={text} weight={700} spacing={0.3} />}
            <rect x={76} y={66} width={48} height={106} fill={u('soft')} opacity={0.5} />
          </g>
          <path d="M76 66 L124 66 L124 172" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={0.8} />
          <circle cx={114} cy={62} r={2.2} fill="#c8c8c8" stroke="#999" strokeWidth={0.5} />
        </>
      );
      break;
    }
    case 'pouch': {
      const pouch = 'M70 52 Q69 40 82 40 L118 40 Q131 40 130 52 L136 156 Q137 174 120 174 L80 174 Q63 174 64 156 Z';
      art = (
        <>
          <clipPath id={`clip-${id}`}><path d={pouch} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={60} y={36} width={80} height={142} fill={u('body')} />
            <path d="M60 130 Q100 108 140 130 L140 180 L60 180 Z" fill={accent} />
            {!logo && m(100, 96, 15)}
            {logo ? <BrandLogo kind={logo} cx={100} cy={sub ? 92 - 8 : 100 - 5} w={56} c={text} a={accent} b={body} /> : <Label x={100} y={sub ? 92 : 100} text={label} font={font} width={56} max={13} color={text} />}
            {sub && <Label x={100} y={106} text={sub} width={54} max={7} color={text} weight={700} spacing={0.4} />}
            <rect x={60} y={36} width={80} height={142} fill={u('puff')} />
            <rect x={60} y={36} width={80} height={142} fill={u('soft')} opacity={0.6} />
            {/* crimped top seal */}
            <rect x={60} y={40} width={80} height={10} fill="#000" opacity={0.12} />
            {Array.from({ length: 14 }, (_, i) => (
              <rect key={i} x={71 + i * 4.2} y={41} width={1.3} height={8} fill="#fff" opacity={0.4} />
            ))}
            <circle cx={78} cy={56} r={2} fill="#fff" opacity={0.9} />
          </g>
          <path d={pouch} fill="none" stroke="#000" strokeOpacity={0.14} strokeWidth={1} />
          <path d="M76 64 C74 90 73 120 74 150" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" fill="none" />
        </>
      );
      break;
    }
    case 'jar': {
      art = (
        <>
          <clipPath id={`clip-${id}`}><rect x={64} y={58} width={72} height={116} rx={14} /></clipPath>
          <g clipPath={u('clip')}>
            <rect x={60} y={56} width={80} height={120} fill="#efe9e2" opacity={0.7} />
            <rect x={64} y={68} width={72} height={106} fill={u('liquid')} />
            {Array.from({ length: 40 }, (_, i) => (
              <circle key={i} cx={66 + ((i * 37) % 68)} cy={70 + ((i * 53) % 100)} r={0.9} fill={lighten(liquid, 0.3)} opacity={0.6} />
            ))}
            <rect x={60} y={88} width={80} height={56} fill={u('front')} />
            <rect x={60} y={140} width={80} height={4} fill={accent} />
            {!logo && m(100, 116, 13)}
            {logo ? <BrandLogo kind={logo} cx={100} cy={sub ? 114 - 8 : 120 - 5} w={62} c={text} a={accent} b={body} /> : <Label x={100} y={sub ? 114 : 120} text={label} font={font} width={62} max={13} color={text} />}
            {sub && <Label x={100} y={128} text={sub} width={58} max={7} color={text} weight={700} spacing={0.6} />}
            <rect x={60} y={56} width={80} height={120} fill={u('cyl')} opacity={0.85} />
          </g>
          <rect x={64} y={58} width={72} height={116} rx={14} fill="none" stroke="#000" strokeOpacity={0.15} />
          <rect x={72} y={50} width={56} height={10} rx={3} fill="#000" opacity={0.28} />
          <rect x={68} y={30} width={64} height={23} rx={4} fill={u('cap')} />
          {capRidges(68, 30, 64, 23, 22)}
          <rect x={68} y={30} width={64} height={4} rx={2} fill="#fff" opacity={0.3} />
        </>
      );
      break;
    }
  }

  return (
    <svg viewBox="28 12 144 176" role="img" aria-label={alt} className={className}>
      <title>{alt}</title>
      {defs}
      {shadow && (
        <>
          <ellipse cx={100} cy={179} rx={44} ry={5} fill="#000" opacity={0.28} filter={u('blur')} />
          <ellipse cx={100} cy={178} rx={30} ry={2.2} fill="#000" opacity={0.18} />
        </>
      )}
      {art}
    </svg>
  );
}

export const ProductImage = memo(ProductImageBase);
