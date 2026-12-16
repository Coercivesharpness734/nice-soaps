import type { SVGProps } from "react";

/**
 * Nice Soaps monogram: a gold crown over an "NS" shield, flanked by filigree.
 * Inherits `currentColor` so it works in the header, footer and favicon.
 */
export function NiceSoapsMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 68"
      fill="none"
      aria-hidden
      className={className}
      {...props}
    >
      {/* crown */}
      <path
        d="M23.5 17 20.5 9.6l5.6 3.1L32 5.4l5.9 7.3 5.6-3.1L40.5 17Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect x="23" y="17.6" width="18" height="2" rx="1" fill="currentColor" />
      <g fill="currentColor">
        <circle cx="20.5" cy="8.8" r="1.5" />
        <circle cx="32" cy="4.6" r="1.6" />
        <circle cx="43.5" cy="8.8" r="1.5" />
      </g>

      {/* shield */}
      <path
        d="M12.5 22.5h39v16.8c0 10.8-8.9 17.8-19.5 22.9-10.6-5.1-19.5-12.1-19.5-22.9Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M16 25.6h32v13.7c0 9-7.5 15-16 19.3-8.5-4.3-16-10.3-16-19.3Z"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.5"
        strokeLinejoin="round"
      />

      {/* NS monogram */}
      <text
        x="32"
        y="45"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-serif), Georgia, 'Times New Roman', serif",
          fontSize: "21px",
          fontWeight: 500,
          letterSpacing: "-0.6px",
        }}
      >
        NS
      </text>

      {/* filigree */}
      <g
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.85"
      >
        <path d="M8.6 33.4c-2.9 1.2-3 4.4-.4 5.8-1.4-1.9-.8-3.8 1-4.7M9.3 42.1c-1.4 3.3.2 5.9 3.5 6.7-1.9-1.5-2.3-3.6-1.1-5.7" />
        <path d="M55.4 33.4c2.9 1.2 3 4.4.4 5.8 1.4-1.9.8-3.8-1-4.7M54.7 42.1c1.4 3.3-.2 5.9-3.5 6.7 1.9-1.5 2.3-3.6 1.1-5.7" />
      </g>
    </svg>
  );
}
