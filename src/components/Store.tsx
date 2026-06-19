import React from "react";
import { COLORS } from "../theme";

/* ============================================================
 *  <Store /> — simple geometric pickup location.
 *  (Asset-swap marker lives at the JSX site below.)
 * ============================================================ */
export const Store: React.FC<{
  width?: number;
  style?: React.CSSProperties;
}> = ({ width = 420, style }) => (
  <svg
    width={width}
    height={width * (360 / 420)}
    viewBox="0 0 420 360"
    style={style}
    aria-label="store"
  >
    {/* TODO: Replace with actual iGoGo character asset */}
    {/* building body */}
    <rect x="30" y="120" width="360" height="240" fill={COLORS.navy} />
    {/* awning */}
    <path d="M10 120 L60 60 L360 60 L410 120 Z" fill={COLORS.red} />
    {/* awning stripes */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        x={40 + i * 58}
        y={70}
        width={28}
        height={48}
        fill={COLORS.white}
        opacity={0.85}
      />
    ))}
    {/* door */}
    <rect x="170" y="220" width="80" height="140" rx="4" fill={COLORS.white} />
    {/* windows */}
    <rect x="60" y="160" width="80" height="60" fill={COLORS.white} />
    <rect x="280" y="160" width="80" height="60" fill={COLORS.white} />
    {/* sign */}
    <rect x="150" y="135" width="120" height="34" rx="6" fill={COLORS.white} />
    <text
      x="210"
      y="160"
      fill={COLORS.red}
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight={900}
      fontSize="22"
      textAnchor="middle"
    >
      SHOP
    </text>
  </svg>
);
