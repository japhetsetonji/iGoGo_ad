import React from "react";
import { COLORS } from "../theme";

/* ============================================================
 *  <Package /> — delivery parcel placeholder.
 *  (Asset-swap marker lives at the JSX site below.)
 * ============================================================ */
export const Package: React.FC<{
  size?: number;
  style?: React.CSSProperties;
}> = ({ size = 120, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    style={style}
    aria-label="package"
  >
    {/* TODO: Replace with actual iGoGo character asset */}
    {/* box */}
    <rect x="12" y="28" width="96" height="80" rx="4" fill={COLORS.navy} />
    {/* lid highlight */}
    <rect x="12" y="28" width="96" height="20" fill={COLORS.red} />
    {/* tape */}
    <rect x="52" y="28" width="16" height="80" fill={COLORS.white} opacity={0.9} />
    {/* I-GoGo tag */}
    <text
      x="60"
      y="86"
      fill={COLORS.white}
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight={900}
      fontSize="16"
      textAnchor="middle"
    >
      I-GO
    </text>
  </svg>
);
