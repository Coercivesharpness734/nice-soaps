import { Bar, Sprig, palettes } from "@/components/soap-art";

/**
 * [PLACEHOLDER PHOTO]
 * Hero still life: handmade soap bars on black stone with warm side light.
 * Replace with a real photograph (approx. 1600×1100) when available.
 * Alt: "Four handmade soap bars on black stone, lit warmly from the side."
 */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 1100"
      role="img"
      aria-label="Handmade soap bars on a black stone surface, lit warmly from the side, with a sprig of eucalyptus and a coil of gold ribbon."
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="hero-warm" cx="76%" cy="32%" r="60%">
          <stop offset="0%" stopColor="#E3C766" stopOpacity="0.22" />
          <stop offset="40%" stopColor="#C9A227" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-cool" cx="16%" cy="10%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#181513" />
          <stop offset="55%" stopColor="#100e0d" />
          <stop offset="100%" stopColor="#0b0b0b" />
        </linearGradient>
        <radialGradient id="hero-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E3C766" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#E3C766" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.7" />
          <stop offset="65%" stopColor="#000000" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hero-vignette" cx="56%" cy="44%" r="70%">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.68" />
        </radialGradient>
        <linearGradient id="hero-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8A6F1B" stopOpacity="0.12" />
          <stop offset="45%" stopColor="#E3C766" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#C9A227" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <rect width="1600" height="1100" fill="#0c0b0a" />
      <rect width="1600" height="1100" fill="url(#hero-warm)" />
      <rect width="1600" height="1100" fill="url(#hero-cool)" />

      {/* stone tabletop */}
      <rect y="640" width="1600" height="460" fill="url(#hero-floor)" />
      <line x1="0" y1="640" x2="1600" y2="640" stroke="#ffffff" strokeOpacity="0.05" />
      <ellipse cx="1020" cy="760" rx="540" ry="230" fill="url(#hero-pool)" />

      {/* contact shadows */}
      <ellipse cx="760" cy="742" rx="260" ry="52" fill="url(#hero-shadow)" />
      <ellipse cx="1080" cy="810" rx="300" ry="56" fill="url(#hero-shadow)" />
      <ellipse cx="1250" cy="760" rx="190" ry="38" fill="url(#hero-shadow)" />

      {/* back bars */}
      <Bar
        x={700}
        y={420}
        w={318}
        h={168}
        rotate={-12}
        palette={palettes.honey}
        id="hero-honey"
        emboss={false}
        opacity={0.9}
      />
      <Bar
        x={1140}
        y={404}
        w={300}
        h={158}
        rotate={10}
        palette={palettes.clay}
        id="hero-clay"
        emboss={false}
        opacity={0.92}
      />

      {/* front bar */}
      <Bar
        x={836}
        y={546}
        w={424}
        h={226}
        rotate={-4}
        palette={palettes.charcoal}
        id="hero-charcoal"
      />

      {/* cut bars showing texture */}
      <Bar
        x={1178}
        y={644}
        w={246}
        h={62}
        rotate={7}
        palette={palettes.milk}
        id="hero-cut-a"
        emboss={false}
      />
      <Bar
        x={1192}
        y={712}
        w={232}
        h={58}
        rotate={4}
        palette={palettes.lavender}
        id="hero-cut-b"
        emboss={false}
      />

      {/* gold ribbon */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M1186 700c40-14 62-54 98-72 32-16 54 6 40 32-12 22-44 28-60 10-14-16-2-36 18-38"
          stroke="url(#hero-ribbon)"
          strokeWidth="9"
          opacity="0.16"
        />
        <path
          d="M1186 700c40-14 62-54 98-72 32-16 54 6 40 32-12 22-44 28-60 10-14-16-2-36 18-38"
          stroke="url(#hero-ribbon)"
          strokeWidth="2.2"
          opacity="0.8"
        />
      </g>

      <Sprig x={1310} y={804} rotate={-26} color="#6a563a" scale={1.3} />
      <Sprig x={1356} y={828} rotate={-4} color="#4e5a45" scale={1} />

      {/* gold dust */}
      {[
        [600, 320, 2.4, 0.4],
        [650, 280, 1.4, 0.28],
        [1040, 286, 2, 0.32],
        [1370, 330, 1.6, 0.28],
        [1478, 470, 2.2, 0.32],
        [900, 350, 1.3, 0.22],
      ].map(([cx, cy, r, o], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#E3C766" opacity={o} />
      ))}

      <rect width="1600" height="1100" fill="url(#hero-vignette)" />
    </svg>
  );
}
