import React from "react";
import { COLORS } from "../theme";
import { RunnerGlyph } from "./RunnerCharacter";

/* ============================================================
 *  <Motorbike /> — the navy runner/rider riding a scooter.
 *  Same flat silhouette mascot, now seated on a delivery bike
 *  with a parcel box on the back.
 *  (Asset-swap marker lives at the JSX site below.)
 * ============================================================ */
export const Motorbike: React.FC<{
  width?: number;
  style?: React.CSSProperties;
}> = ({ width = 480, style }) => (
  <svg
    width={width}
    height={width * (320 / 480)}
    viewBox="0 0 480 320"
    style={style}
    aria-label="rider on motorbike"
  >
    {/* TODO: Replace with actual iGoGo character asset */}
    {/* wheels */}
    <circle cx="110" cy="250" r="52" fill={COLORS.navy} />
    <circle cx="110" cy="250" r="22" fill={COLORS.white} />
    <circle cx="380" cy="250" r="52" fill={COLORS.navy} />
    <circle cx="380" cy="250" r="22" fill={COLORS.white} />

    {/* scooter body */}
    <path
      d="M110 250 L210 250 Q230 200 300 200 L360 200 L380 250 Z"
      fill={COLORS.red}
    />
    {/* handlebar + front */}
    <path d="M150 130 L170 250 L150 250 L130 140 Z" fill={COLORS.navy} />
    {/* delivery box on the back */}
    <rect x="300" y="150" width="70" height="60" rx="6" fill={COLORS.navy} />
    <text
      x="335"
      y="188"
      fill={COLORS.white}
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight={900}
      fontSize="20"
      textAnchor="middle"
    >
      I-GO
    </text>

    {/* rider (mascot) seated, leaning into the ride */}
    <g transform="translate(150 30) scale(0.85)">
      <RunnerGlyph color={COLORS.navy} />
    </g>
  </svg>
);
