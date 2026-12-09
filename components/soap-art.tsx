import type { ArtVariant } from "@/lib/products";

export type Palette = {
  face: [string, string];
  top: string;
  speck: string;
  botanical: string;
  glow: string;
};

export const palettes: Record<ArtVariant, Palette> = {
  charcoal: {
    face: ["#2c2c2c", "#0e0e0e"],
    top: "#3b3b3b",
    speck: "#4d4d4d",
    botanical: "#6a563a",
    glow: "rgba(201,162,39,0.12)",
  },
  honey: {
    face: ["#e7d8b6", "#bda06d"],
    top: "#f2e5c6",
    speck: "#9d7c46",
    botanical: "#8a6a35",
    glow: "rgba(227,199,102,0.15)",
  },
  lavender: {
    face: ["#cec4d6", "#94879f"],
    top: "#e6dfeb",
    speck: "#7f7198",
    botanical: "#7f7198",
    glow: "rgba(190,170,220,0.14)",
  },
  neem: {
    face: ["#a7b594", "#6c7a60"],
    top: "#bdcbA9",
    speck: "#55634a",
    botanical: "#5e7051",
    glow: "rgba(163,190,140,0.13)",
  },
  milk: {
    face: ["#e8dcc6", "#c4ae8d"],
    top: "#f4e9d6",
    speck: "#bd955f",
    botanical: "#cf9c46",
    glow: "rgba(240,220,180,0.15)",
  },
  clay: {
    face: ["#c3978e", "#8b5d55"],
    top: "#d9b0a6",
    speck: "#744a43",
    botanical: "#8a6a4a",
    glow: "rgba(220,170,150,0.14)",
  },
  bundle: {
    face: ["#cfc7b7", "#9a9282"],
    top: "#e2dbcd",
    speck: "#7e7768",
    botanical: "#5e7051",
    glow: "rgba(201,162,39,0.15)",
  },
};

const speckles = [
  [0.1, 0.3],
  [0.17, 0.72],
  [0.24, 0.5],
  [0.31, 0.18],
  [0.36, 0.66],
  [0.43, 0.36],
  [0.48, 0.78],
  [0.55, 0.22],
  [0.6, 0.55],
  [0.66, 0.32],
  [0.71, 0.71],
  [0.78, 0.42],
  [0.84, 0.62],
  [0.9, 0.28],
  [0.28, 0.86],
  [0.52, 0.12],
];

function Emboss({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`} stroke="#C9A227" fill="none" opacity="0.5">
      <path d="M0 -19 17 0 0 19 -17 0Z" strokeWidth="1.3" />
      <path d="M-17 0h34M0 -19l-8 19 8 19 8-19Z" strokeWidth="0.9" opacity="0.75" />
    </g>
  );
}

export function Bar({
  x,
  y,
  w,
  h,
  rotate,
  palette,
  id,
  emboss = true,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  palette: Palette;
  id: string;
  emboss?: boolean;
  opacity?: number;
}) {
  const r = Math.min(h * 0.16, 30);
  return (
    <g transform={`rotate(${rotate} ${x + w / 2} ${y + h / 2})`} opacity={opacity}>
      {/* top lip / bevel */}
      <rect x={x} y={y - 14} width={w} height={h + 14} rx={r} fill={palette.top} />
      {/* body */}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#face-${id})`} />
      {/* top sheen */}
      <rect x={x + 14} y={y + 9} width={w - 28} height={2} rx={1} fill="#ffffff" opacity="0.18" />
      {/* bottom turn */}
      <rect
        x={x + 4}
        y={y + h - 12}
        width={w - 8}
        height={9}
        rx={4}
        fill="#000000"
        opacity="0.18"
      />
      {/* hand-cut edge marks */}
      <g stroke={palette.speck} strokeWidth="1" opacity="0.25" strokeLinecap="round">
        <path d={`M${x + 26} ${y + 26}l-6 10`} />
        <path d={`M${x + 44} ${y + 20}l-3 8`} />
        <path d={`M${x + w - 34} ${y + h - 26}l6 -10`} />
      </g>
      {/* gold rim light */}
      <rect
        x={x + 0.75}
        y={y + 0.75}
        width={w - 1.5}
        height={h - 1.5}
        rx={r}
        fill="none"
        stroke="#C9A227"
        strokeWidth="1.2"
        opacity="0.13"
      />
      {speckles.map(([px, py], i) => (
        <circle
          key={i}
          cx={x + 20 + px * (w - 40)}
          cy={y + 18 + py * (h - 36)}
          r={i % 4 === 0 ? 2.4 : 1.5}
          fill={palette.speck}
          opacity={0.35 + (i % 3) * 0.1}
        />
      ))}
      {emboss && <Emboss cx={x + w / 2} cy={y + h / 2} />}
    </g>
  );
}

export function Sprig({
  x,
  y,
  rotate = 0,
  color,
  scale = 1,
}: {
  x: number;
  y: number;
  rotate?: number;
  color: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity="0.8">
      <path
        d="M0 0C14 -22 30 -44 52 -74"
        stroke={color}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
      {[0.18, 0.34, 0.5, 0.66, 0.82].map((t, i) => {
        const px = 52 * t;
        const py = -74 * t;
        const side = i % 2 === 0 ? 1 : -1;
        return (
          <ellipse
            key={t}
            cx={px + 7 * side}
            cy={py - 6}
            rx="11"
            ry="4.6"
            fill={color}
            opacity="0.55"
            transform={`rotate(${side * 40} ${px + 7 * side} ${py - 6})`}
          />
        );
      })}
    </g>
  );
}

export function SoapArt({
  variant,
  label,
  className,
  ribbon = false,
}: {
  variant: ArtVariant;
  label: string;
  className?: string;
  ribbon?: boolean;
}) {
  const p = palettes[variant];
  const id = variant;

  return (
    <svg
      viewBox="0 0 800 800"
      role="img"
      aria-label={`${label} — studio still life: a handmade soap bar on black stone.`}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`bg-${id}`} cx="54%" cy="36%" r="68%">
          <stop offset="0%" stopColor={p.glow} />
          <stop offset="46%" stopColor="#ffffff" stopOpacity="0.022" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`face-${id}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={p.face[0]} />
          <stop offset="100%" stopColor={p.face[1]} />
        </linearGradient>
        <radialGradient id={`shadow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C9A227" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#E3C766" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C9A227" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id={`vig-${id}`} cx="50%" cy="46%" r="72%">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.6" />
        </radialGradient>
      </defs>

      {/* studio backdrop */}
      <rect width="800" height="800" fill="#0d0d0d" />
      <rect width="800" height="800" fill={`url(#bg-${id})`} />
      <rect y="562" width="800" height="238" fill="#ffffff" opacity="0.012" />
      <line x1="0" y1="562" x2="800" y2="562" stroke="#ffffff" strokeOpacity="0.05" />

      {/* contact shadows */}
      <ellipse cx="410" cy="598" rx="270" ry="46" fill={`url(#shadow-${id})`} />
      <ellipse cx="470" cy="470" rx="210" ry="40" fill={`url(#shadow-${id})`} opacity="0.55" />

      {variant === "bundle" ? (
        <g>
          <Bar x={238} y={236} w={286} h={166} rotate={-10} palette={p} id={id} emboss={false} opacity={0.85} />
          <Bar x={338} y={276} w={284} h={164} rotate={7} palette={p} id={id} emboss={false} opacity={0.92} />
          <Bar x={242} y={352} w={330} h={188} rotate={-2} palette={p} id={id} />
          <g opacity="0.9">
            <rect x="398" y="322" width="9" height="238" fill={`url(#gold-${id})`} transform="rotate(-2 402 442)" />
            <rect x="254" y="426" width="296" height="8" fill={`url(#gold-${id})`} transform="rotate(-2 402 430)" />
          </g>
          <Sprig x={604} y={556} rotate={-18} color={p.botanical} scale={0.9} />
        </g>
      ) : (
        <g>
          {/* bar behind, for depth */}
          <Bar
            x={302}
            y={262}
            w={312}
            h={172}
            rotate={-13}
            palette={p}
            id={id}
            emboss={false}
            opacity={0.42}
          />
          {/* front bar */}
          <Bar x={206} y={348} w={390} h={220} rotate={-5} palette={p} id={id} />
          {ribbon && (
            <g opacity="0.85">
              <rect
                x="394"
                y="318"
                width="10"
                height="276"
                fill={`url(#gold-${id})`}
                transform="rotate(-5 399 456)"
              />
            </g>
          )}
          <Sprig x={590} y={548} rotate={-24} color={p.botanical} scale={0.95} />
        </g>
      )}

      {/* gold dust */}
      {[
        [612, 210, 2.4, 0.45],
        [652, 250, 1.6, 0.3],
        [168, 252, 2, 0.35],
        [208, 218, 1.4, 0.28],
        [560, 620, 1.6, 0.25],
      ].map(([cx, cy, r, o], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#E3C766" opacity={o} />
      ))}

      <rect width="800" height="800" fill={`url(#vig-${id})`} />
    </svg>
  );
}

export function AtelierArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 800"
      role="img"
      aria-label="Gold line illustration of a soap mould, pouring pitcher and a botanical sprig on a dark background."
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="atelier-glow" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#C9A227" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="800" fill="#0d0d0d" />
      <rect width="800" height="800" fill="url(#atelier-glow)" />
      {Array.from({ length: 5 }).map((_, i) => (
        <line
          key={i}
          x1={120 + i * 140}
          y1="90"
          x2={120 + i * 140}
          y2="710"
          stroke="#ffffff"
          strokeOpacity="0.035"
        />
      ))}
      <g stroke="#C9A227" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="252" y="486" width="300" height="112" rx="14" />
        <line x1="300" y1="498" x2="300" y2="586" strokeOpacity="0.5" />
        <line x1="375" y1="498" x2="375" y2="586" strokeOpacity="0.5" />
        <line x1="450" y1="498" x2="450" y2="586" strokeOpacity="0.5" />
        <path d="M336 300h132l-16 148a26 26 0 0 1-26 22h-48a26 26 0 0 1-26-22Z" />
        <path d="M468 336c34 4 48 22 44 46-4 22-22 32-44 30" />
        <path d="M340 300c0-26 22-44 62-44s62 18 62 44" />
        <path d="M400 452v30" strokeOpacity="0.55" strokeDasharray="4 7" />
        <path d="M600 560c26-46 52-92 78-148" strokeOpacity="0.7" />
        <ellipse cx="632" cy="500" rx="16" ry="7" transform="rotate(-38 632 500)" strokeOpacity="0.7" />
        <ellipse cx="660" cy="452" rx="16" ry="7" transform="rotate(-44 660 452)" strokeOpacity="0.7" />
        <ellipse cx="686" cy="404" rx="15" ry="6.5" transform="rotate(-50 686 404)" strokeOpacity="0.7" />
        <path d="M214 420c-16-20 14-34 0-58M232 440c-14-18 12-30 0-50" strokeOpacity="0.3" />
      </g>
      <line x1="252" y1="640" x2="552" y2="640" stroke="#ffffff" strokeOpacity="0.06" />
    </svg>
  );
}
