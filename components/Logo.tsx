import { useId } from "react";

/**
 * YPM monogram, read left to right.
 * The Y's right arm runs straight into the stem of the P, so the two letters
 * share one stroke; the M follows. The dot marks the node at the Y's junction.
 */
export default function Logo({ size = 32, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      height={size}
      width={(size * 106) / 64}
      viewBox="0 0 106 64"
      fill="none"
      className={className}
      role="img"
      aria-label="YPM monogram"
    >
      <defs>
        <linearGradient id={id} x1="4" y1="60" x2="102" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff6a3a" />
          <stop offset="1" stopColor="#f2c14e" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12L22 38L40 12"/>
        <path d="M22 38V54"/>
        <path d="M40 12V54"/>
        <path d="M40 12H46A8 8 0 0 1 46 28H40"/>
        <path d="M66 54V12L83 36L100 12V54"/>
      </g>
      <circle cx="22" cy="38" r="3.6" fill="#5fbfa5" />
    </svg>
  );
}
