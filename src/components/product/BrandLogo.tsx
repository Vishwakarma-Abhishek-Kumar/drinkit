import type { ReactNode } from 'react';

/**
 * Vector brand marks drawn in each brand's recognisable style (lettering + signature emblem).
 * Every mark is authored in a 100 × 44 box centred on (0, 0) and scaled onto the pack label.
 */
export type LogoKey =
  | 'cocacola' | 'pepsi' | 'sprite' | 'thumsup' | 'fanta' | 'mtndew' | '7up' | 'limca' | 'mirinda'
  | 'redbull' | 'monster' | 'sting' | 'real' | 'tropicana' | 'paperboat' | 'maaza'
  | 'bisleri' | 'kinley' | 'aquafina' | 'himalayan' | 'vitaminwater'
  | 'amul' | 'motherdairy' | 'starbucks' | 'nescafe' | 'lipton' | 'tatatea'
  | 'wholetruth' | 'gatorade' | 'powerade' | 'schweppes' | 'coolberg';

export const BRAND_LOGO: Record<string, LogoKey> = {
  'Coca-Cola': 'cocacola', Pepsi: 'pepsi', Sprite: 'sprite', 'Thums Up': 'thumsup', Fanta: 'fanta',
  'Mountain Dew': 'mtndew', '7UP': '7up', Limca: 'limca', Mirinda: 'mirinda', 'Red Bull': 'redbull',
  Monster: 'monster', Sting: 'sting', Real: 'real', Tropicana: 'tropicana', 'Paper Boat': 'paperboat',
  Maaza: 'maaza', Bisleri: 'bisleri', Kinley: 'kinley', Aquafina: 'aquafina', Himalayan: 'himalayan',
  Vitaminwater: 'vitaminwater', Amul: 'amul', 'Mother Dairy': 'motherdairy', Starbucks: 'starbucks',
  'Nescafé': 'nescafe', Lipton: 'lipton', 'Tata Tea': 'tatatea', 'The Whole Truth': 'wholetruth',
  Gatorade: 'gatorade', Powerade: 'powerade', Schweppes: 'schweppes', Coolberg: 'coolberg',
};

const SANS = "'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
const SCRIPT = "'Brush Script MT', 'Segoe Script', 'Lucida Handwriting', Georgia, serif";
const SERIF = "Georgia, 'Times New Roman', serif";
const IMPACT = "Impact, 'Arial Narrow', 'Roboto Condensed', sans-serif";

type T = { x?: number; y?: number; size: number; fill: string; family?: string; weight?: number; italic?: boolean; stroke?: string; sw?: number; ls?: number; w?: number; children: ReactNode };
function Txt({ x = 0, y = 0, size, fill, family = SANS, weight = 800, italic, stroke, sw, ls, w, children }: T) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      fontFamily={family}
      fontWeight={weight}
      fontStyle={italic ? 'italic' : undefined}
      textAnchor="middle"
      dominantBaseline="central"
      stroke={stroke}
      strokeWidth={sw}
      paintOrder="stroke"
      letterSpacing={ls}
      textLength={w}
      lengthAdjust={w ? 'spacingAndGlyphs' : undefined}
    >
      {children}
    </text>
  );
}

interface Props {
  kind: LogoKey;
  cx: number;
  cy: number;
  /** Rendered width on the pack. */
  w: number;
  /** Label text colour / accent / pack body colour. */
  c: string;
  a: string;
  b: string;
}

export function BrandLogo({ kind, cx, cy, w, c, a, b }: Props) {
  const s = w / 100;
  return <g transform={`translate(${cx} ${cy}) scale(${s})`}>{mark(kind, c, a, b)}</g>;
}

function mark(kind: LogoKey, c: string, a: string, b: string): ReactNode {
  switch (kind) {
    case 'cocacola':
      return (
        <>
          <Txt size={30} fill={c} family={SCRIPT} weight={700} italic w={96} y={-3}>Coca-Cola</Txt>
          <path d="M-48 14 C-20 4 8 22 48 10 L48 13 C8 26 -20 8 -48 17 Z" fill={c} />
        </>
      );
    case 'pepsi':
      return (
        <>
          <circle cx={-30} cy={0} r={17} fill="#fff" />
          <path d="M-47 0 A17 17 0 0 1 -13 0 C-22 -6 -36 4 -47 0 Z" fill="#E32934" />
          <path d="M-46.6 3 C-36 7 -24 -3 -13.4 2 A17 17 0 0 1 -46.6 3 Z" fill="#004B93" />
          <circle cx={-30} cy={0} r={17} fill="none" stroke={c} strokeWidth={1.2} opacity={0.6} />
          <Txt x={18} size={20} fill={c} ls={1} w={58}>PEPSI</Txt>
        </>
      );
    case 'sprite':
      return (
        <>
          <path d="M-46 12 C-20 2 10 18 46 4" stroke="#FFD100" strokeWidth={4} fill="none" strokeLinecap="round" />
          <Txt size={28} fill={c} family={SANS} weight={800} italic stroke="#0B5E2B" sw={2.4} w={86} y={-4}>Sprite</Txt>
        </>
      );
    case 'thumsup':
      return (
        <>
          <g transform="translate(-36 0)">
            <path d="M-8 -2 h5 v14 h-5 z" fill={c} />
            <path d="M-1 -2 l6 -12 c2 -3 6 -1 5 2 l-2 7 h8 c3 0 4 3 3 5 l-3 11 c-1 2 -2 3 -4 3 h-13 z" fill={c} />
          </g>
          <Txt x={10} y={-7} size={14} fill={c} family={SCRIPT} weight={700} italic w={60}>Thums</Txt>
          <Txt x={10} y={9} size={16} fill={a} weight={900} w={34} stroke={c} sw={1.2}>UP</Txt>
        </>
      );
    case 'fanta':
      return (
        <>
          <path d="M14 -22 c6 -6 16 -4 18 2 c-8 -1 -12 0 -18 -2 z" fill="#3FA34D" />
          <Txt size={30} fill={a} weight={900} stroke={c} sw={3} w={84}>fanta</Txt>
        </>
      );
    case 'mtndew':
      return (
        <>
          <Txt y={-10} size={16} fill={c} family={IMPACT} weight={900} stroke="#E31B23" sw={1.5} w={50}>MTN</Txt>
          <Txt y={9} size={22} fill={c} family={IMPACT} weight={900} stroke="#E31B23" sw={1.5} w={68}>DEW</Txt>
        </>
      );
    case '7up':
      return (
        <>
          <Txt x={-16} size={40} fill={c} weight={900} w={26}>7</Txt>
          <circle cx={14} cy={-8} r={8} fill="#E41E2B" />
          <Txt x={16} y={10} size={18} fill={c} weight={900} w={30}>UP</Txt>
        </>
      );
    case 'limca':
      return (
        <>
          <circle cx={-34} cy={0} r={11} fill="#E9F35C" stroke="#fff" strokeWidth={2} />
          {[0, 60, 120].map((r) => (
            <line key={r} x1={-34} y1={-9} x2={-34} y2={9} stroke="#fff" strokeWidth={1.2} transform={`rotate(${r} -34 0)`} />
          ))}
          <Txt x={12} size={24} fill={c} family={SCRIPT} weight={700} italic w={62}>Limca</Txt>
        </>
      );
    case 'mirinda':
      return (
        <>
          <ellipse cx={0} cy={0} rx={48} ry={15} fill={a} />
          <Txt size={20} fill="#fff" weight={900} italic w={84}>Mirinda</Txt>
        </>
      );
    case 'redbull':
      return (
        <>
          <circle cx={0} cy={-6} r={11} fill="#FFC906" />
          <path d="M-40 4 l10 -10 l8 2 l6 -6 l6 4 l-4 4 l4 6 l-8 2 l-6 6 l-12 0 z" fill="#DB0A40" />
          <path d="M40 4 l-10 -10 l-8 2 l-6 -6 l-6 4 l4 4 l-4 6 l8 2 l6 6 l12 0 z" fill="#DB0A40" />
          <Txt y={17} size={14} fill="#DB0A40" family={SANS} weight={900} w={60}>Red Bull</Txt>
        </>
      );
    case 'monster':
      return (
        <>
          {[-14, 0, 14].map((x) => (
            <path key={x} d={`M${x - 3} -22 l6 0 l-2 13 l3 -1 l-3 26 l-1 -16 l-3 1 z`} fill={c} />
          ))}
          <Txt y={16} size={10} fill="#fff" family={IMPACT} weight={900} ls={1} w={70}>MONSTER</Txt>
        </>
      );
    case 'sting':
      return (
        <>
          <path d="M-42 -14 L-22 -14 L-30 0 L-20 0 L-40 20 L-34 4 L-44 4 Z" fill="#FFD100" />
          <Txt x={10} size={24} fill={c} family={IMPACT} weight={900} italic stroke={b === '#E4002B' ? '#7A0016' : '#000'} sw={1.5} w={70}>STING</Txt>
        </>
      );
    case 'real':
      return (
        <>
          <ellipse cx={0} cy={0} rx={44} ry={17} fill="#fff" />
          <ellipse cx={0} cy={0} rx={44} ry={17} fill="none" stroke="#3E9B3A" strokeWidth={2.5} />
          <Txt size={24} fill="#E2231A" family={SCRIPT} weight={700} italic w={60}>Réal</Txt>
        </>
      );
    case 'tropicana':
      return (
        <>
          <path d="M4 -20 c6 -6 14 -4 16 0 c-6 0 -10 2 -16 0 z" fill="#3E9B3A" />
          <path d="M4 -20 c-6 -6 -14 -4 -16 0 c6 0 10 2 16 0 z" fill="#2E7D32" />
          <Txt y={2} size={24} fill={c === '#FFFFFF' ? '#fff' : '#2E7D32'} family={SCRIPT} weight={700} italic stroke={c === '#FFFFFF' ? '#2E7D32' : undefined} sw={2} w={92}>Tropicana</Txt>
        </>
      );
    case 'paperboat':
      return (
        <>
          <path d="M-44 4 L-16 4 L-22 12 L-38 12 Z" fill={c} />
          <path d="M-31 4 L-31 -18 L-18 2 Z" fill={c} opacity={0.85} />
          <path d="M-32 2 L-32 -12 L-42 2 Z" fill={c} opacity={0.6} />
          <Txt x={14} y={-6} size={14} fill={c} family={SERIF} weight={700} w={54}>Paper</Txt>
          <Txt x={14} y={10} size={14} fill={c} family={SERIF} weight={700} w={48}>Boat</Txt>
        </>
      );
    case 'maaza':
      return (
        <>
          <ellipse cx={-34} cy={2} rx={10} ry={12} fill="#FFB000" transform="rotate(-20 -34 2)" />
          <path d="M-32 -10 c4 -6 10 -6 12 -3 c-5 0 -8 1 -12 3 z" fill="#2E8B3A" />
          <Txt x={12} size={28} fill={c} family={SCRIPT} weight={700} italic stroke="#B33A00" sw={1.5} w={66}>Maaza</Txt>
        </>
      );
    case 'bisleri':
      return (
        <>
          <path d="M-46 -8 l12 -12 l8 7 l10 -10 l14 15 z" fill="#fff" opacity={0.9} />
          <Txt y={6} size={26} fill={c} family={SCRIPT} weight={700} italic stroke="#0A6E3A" sw={1.6} w={88}>Bisleri</Txt>
        </>
      );
    case 'kinley':
      return (
        <>
          <path d="M-44 12 C-20 20 20 4 44 12" stroke="#E41E2B" strokeWidth={3} fill="none" />
          <Txt y={-2} size={28} fill={c} family={SCRIPT} weight={700} italic w={78}>Kinley</Txt>
        </>
      );
    case 'aquafina':
      return (
        <>
          <circle cx={0} cy={-8} r={9} fill="#F6A21E" />
          <path d="M-30 4 L-12 -12 L0 0 L12 -10 L30 4 Z" fill="#fff" />
          <Txt y={13} size={14} fill={c} weight={800} w={70}>aquafina</Txt>
        </>
      );
    case 'himalayan':
      return (
        <>
          <path d="M-30 2 L-14 -18 L-4 -6 L8 -20 L30 2 Z" fill={c} />
          <path d="M-14 -18 L-10 -12 L-17 -12 Z M8 -20 L13 -13 L4 -13 Z" fill="#fff" />
          <Txt y={13} size={14} fill={c} family={SERIF} weight={700} w={76}>Himalayan</Txt>
        </>
      );
    case 'vitaminwater':
      return (
        <>
          <Txt y={-6} size={20} fill={c} weight={800} w={80}>vitamin</Txt>
          <Txt y={11} size={14} fill={c} weight={500} w={54}>water</Txt>
        </>
      );
    case 'amul':
      return (
        <>
          <rect x={-40} y={-16} width={80} height={32} rx={4} fill="#fff" />
          <Txt size={26} fill="#D7261E" family={SCRIPT} weight={700} italic w={64}>Amul</Txt>
        </>
      );
    case 'motherdairy':
      return (
        <>
          <path d="M-36 -16 C-32 -8 -26 -2 -26 4 A10 10 0 0 1 -46 4 C-46 -2 -40 -8 -36 -16 Z" fill={c} />
          <Txt x={12} y={-7} size={13} fill={c} family={SERIF} weight={700} w={54}>Mother</Txt>
          <Txt x={12} y={9} size={13} fill={c} family={SERIF} weight={700} w={42}>Dairy</Txt>
        </>
      );
    case 'starbucks':
      return (
        <>
          <circle cx={0} cy={-4} r={15} fill="#00704A" stroke="#fff" strokeWidth={2.5} />
          <circle cx={0} cy={-4} r={9} fill="#fff" />
          <path d="M0 -11 l2 5 l5 0 l-4 3 l2 5 l-5 -3 l-5 3 l2 -5 l-4 -3 l5 0 z" fill="#00704A" />
          <Txt y={17} size={9} fill={c} weight={800} ls={1} w={64}>STARBUCKS</Txt>
        </>
      );
    case 'nescafe':
      return (
        <>
          <Txt y={-2} size={18} fill={c} family={SERIF} weight={700} ls={0.5} w={90}>NESCAFÉ</Txt>
          <line x1={-40} y1={11} x2={40} y2={11} stroke={c} strokeWidth={1} opacity={0.7} />
        </>
      );
    case 'lipton':
      return (
        <>
          <ellipse cx={0} cy={0} rx={44} ry={17} fill="#E41E2B" />
          <ellipse cx={0} cy={0} rx={40} ry={14} fill="none" stroke="#FFD100" strokeWidth={1.5} />
          <Txt size={22} fill="#FFD100" family={SERIF} weight={700} italic w={60}>Lipton</Txt>
        </>
      );
    case 'tatatea':
      return (
        <>
          <path d="M-42 -6 h18 v8 a9 9 0 0 1 -18 0 z" fill={c} />
          <path d="M-24 -3 a4 4 0 0 1 0 8" stroke={c} strokeWidth={2} fill="none" />
          <Txt x={12} y={-7} size={14} fill={c} weight={900} ls={1} w={44}>TATA</Txt>
          <Txt x={12} y={9} size={14} fill={a === '#5A0F0F' ? '#FFD86B' : c} weight={900} ls={1} w={40}>TEA</Txt>
        </>
      );
    case 'wholetruth':
      return (
        <>
          <Txt y={-8} size={11} fill={c} weight={900} ls={1} w={70}>THE WHOLE</Txt>
          <Txt y={8} size={16} fill={c} weight={900} ls={1} w={70}>TRUTH</Txt>
        </>
      );
    case 'gatorade':
      return (
        <>
          <path d="M-8 -22 L8 -22 L-2 -6 L8 -6 L-10 16 L-4 0 L-14 0 Z" fill="#FF6A00" />
          <Txt y={16} size={11} fill={c} weight={900} italic ls={0.5} w={78}>GATORADE</Txt>
        </>
      );
    case 'powerade':
      return (
        <>
          <path d="M-46 8 L40 -6 L36 -12 L48 -4 L38 4 L38 -2 Z" fill="#22B5F2" />
          <Txt y={-2} size={18} fill={c} family={IMPACT} weight={900} italic w={86}>POWERADE</Txt>
        </>
      );
    case 'schweppes':
      return (
        <>
          <path d="M0 -20 c-6 4 -6 10 0 12 c6 -2 6 -8 0 -12 z" fill={a} />
          <path d="M-10 -12 c-4 4 -2 8 2 8 M10 -12 c4 4 2 8 -2 8" stroke={a} strokeWidth={1.5} fill="none" />
          <Txt y={8} size={22} fill={c} family={SCRIPT} weight={700} italic w={88}>Schweppes</Txt>
        </>
      );
    case 'coolberg':
      return (
        <>
          <path d="M-6 -22 c-8 2 -10 10 -6 14 c6 -2 8 -8 6 -14 z M6 -22 c8 2 10 10 6 14 c-6 -2 -8 -8 -6 -14 z" fill="#9AD06A" />
          <Txt y={8} size={18} fill={c} family={IMPACT} weight={900} ls={1} w={88}>COOLBERG</Txt>
        </>
      );
  }
}
