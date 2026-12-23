import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const Bag = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5.4 8h13.2l1.1 12.2a1.4 1.4 0 0 1-1.4 1.5H5.7a1.4 1.4 0 0 1-1.4-1.5Z" />
    <path d="M9 8V6.4a3 3 0 0 1 6 0V8" />
  </svg>
);

export const Menu = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3.5 7h17M3.5 12h17M3.5 17h11" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ArrowRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);

export const ArrowLeft = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 12H5M10.5 6.5 5 12l5.5 5.5" />
  </svg>
);

export const Plus = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Minus = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const Star = ({ className, ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className} {...props}>
    <path d="M12 2.6l2.9 6.05 6.6.9-4.8 4.6 1.2 6.55L12 17.55l-5.9 3.15 1.2-6.55-4.8-4.6 6.6-.9Z" />
  </svg>
);

export const Truck = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2.8 7.2h10.4v9.6H2.8z" />
    <path d="M13.2 10.6h3.6l3.4 3.2v3H13.2" />
    <circle cx="6.6" cy="17.8" r="1.7" />
    <circle cx="16.6" cy="17.8" r="1.7" />
  </svg>
);

export const Shield = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.2 5 6v5.6c0 4.4 3 7.5 7 9.2 4-1.7 7-4.8 7-9.2V6Z" />
    <path d="m9.2 12 1.9 1.9 3.8-4" />
  </svg>
);

export const Leaf = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 4C10 4 4.5 8 4.5 14.5A5.5 5.5 0 0 0 10 20C17 20 20 13.5 20 4Z" />
    <path d="M4.8 19.4C8 15.5 11.5 12 16 9.5" />
  </svg>
);

export const Hand = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M8.4 12.4V5.9a1.5 1.5 0 0 1 3 0v5.2" />
    <path d="M11.4 11V4.9a1.5 1.5 0 0 1 3 0v6.1" />
    <path d="M14.4 11V6.4a1.5 1.5 0 0 1 3 0V14c0 4.2-2.6 6.6-6 6.6-3.1 0-4.6-1.5-6-4.3l-1.5-3a1.5 1.5 0 0 1 2.5-1.6l1.5 2" />
  </svg>
);

export const Chat = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20.5 12.2c0 4-3.8 7.2-8.5 7.2-1 0-2-.15-2.9-.42L4 20.5l1.3-3.6a6.8 6.8 0 0 1-1.8-4.7C3.5 8.2 7.3 5 12 5s8.5 3.2 8.5 7.2Z" />
    <path d="M8.8 12h.01M12 12h.01M15.2 12h.01" strokeWidth="2" />
  </svg>
);

export const Calendar = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.8" y="5.4" width="16.4" height="15" rx="2" />
    <path d="M8 3.4v4M16 3.4v4M3.8 10h16.4" />
  </svg>
);

export const Play = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M10.2 8.6 15.6 12l-5.4 3.4Z" />
  </svg>
);

export const Lock = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="4.8" y="10.4" width="14.4" height="9.6" rx="2" />
    <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6" />
  </svg>
);

export const Instagram = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="4.6" />
    <circle cx="12" cy="12" r="3.9" />
    <path d="M17.2 6.9h.01" strokeWidth="2" />
  </svg>
);

export const Whatsapp = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.8 20.2l1.4-4.1a8.2 8.2 0 1 1 15-4.4Z" />
    <path d="M8.9 8.3c.5-.1.7.1.9.6l.6 1.4c.1.3 0 .5-.2.7l-.5.6c.6 1.2 1.5 2.1 2.7 2.7l.6-.5c.2-.2.4-.3.7-.2l1.4.6c.5.2.7.4.6.9-.2 1.1-1.1 1.7-2.2 1.6-2.9-.3-5.5-2.9-5.8-5.8-.1-1.1.5-2 1.2-2.6Z" />
  </svg>
);

export const Sparkle = ({ className, ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className} {...props}>
    <path d="M12 2.5c.5 4.9 2.6 7 7.5 7.5-4.9.5-7 2.6-7.5 7.5-.5-4.9-2.6-7-7.5-7.5 4.9-.5 7-2.6 7.5-7.5Z" />
  </svg>
);

export const MapPin = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M19 10.2c0 5.2-7 11.3-7 11.3s-7-6.1-7-11.3a7 7 0 1 1 14 0Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7.4V12l3.2 2" />
  </svg>
);

export const Gem = ({ className, ...props }: IconProps) => (
  <svg viewBox="0 0 32 32" fill="none" aria-hidden className={className} {...props}>
    <path
      d="M9 5h14l5 8-12 15L4 13Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path
      d="M4 13h24M9 5l3.6 8L16 28l3.4-15L23 5"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
      opacity="0.75"
    />
  </svg>
);

export const Send = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20.5 3.5 3.8 10.4l6.8 3 3 6.8Z" />
    <path d="M20.5 3.5 10.6 13.4" />
  </svg>
);

export const Quote = ({ className, ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className} {...props}>
    <path d="M9.6 5.4C6 6.9 4 9.9 4 13.4c0 3.1 1.7 5.2 4.3 5.2 2.1 0 3.7-1.5 3.7-3.6 0-2-1.4-3.4-3.3-3.4-.3 0-.7 0-1 .1.3-1.5 1.6-2.9 3.4-3.8L9.6 5.4Zm9 0c-3.6 1.5-5.6 4.5-5.6 8 0 3.1 1.7 5.2 4.3 5.2 2.1 0 3.7-1.5 3.7-3.6 0-2-1.4-3.4-3.3-3.4-.3 0-.7 0-1 .1.3-1.5 1.6-2.9 3.4-3.8l-1.5-2.5Z" />
  </svg>
);

export const Music = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9 18V6.5L19 4v11.5" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="16.5" cy="15.5" r="2.5" />
  </svg>
);

export const Card = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="2.8" y="5.6" width="18.4" height="12.8" rx="2" />
    <path d="M2.8 10h18.4" />
    <path d="M6.4 14.6h3.2" />
  </svg>
);

export const Help = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M9.6 9.4a2.5 2.5 0 1 1 3.8 2.1c-.9.6-1.4 1.1-1.4 2.1" />
    <path d="M12 16.6h.01" strokeWidth="2" />
  </svg>
);

export const ChevronDown = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
  </svg>
);


