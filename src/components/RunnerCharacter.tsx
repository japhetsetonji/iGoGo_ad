import React from "react";
import { COLORS } from "../theme";

/* ============================================================
 *  I-GoGo RUNNER / RIDER MASCOT
 *  Flat 2D cartoon silhouette — solid navy, no outlines, no
 *  gradients, bold geometric limbs, small cap, leaning forward.
 *  This is the SAME character used in the logo and every scene.
 *  (Asset-swap marker lives at the JSX site below.)
 * ============================================================ */

/**
 * `RunnerGlyph` is just the path group (no <svg> wrapper) so it can be
 * dropped into other SVGs (e.g. the logo) at any transform.
 * Drawn inside a 0 0 200 210 coordinate box, facing/leaning right.
 */
export const RunnerGlyph: React.FC<{ color?: string }> = ({
  color = COLORS.navy,
}) => (
  <g fill={color} stroke="none">
    {/* TODO: Replace with actual iGoGo character asset */}
    {/* back leg (extended behind, pushing off) */}
    <path d="M74 132 L40 196 Q38 204 48 205 Q56 205 60 198 L96 142 Z" />
    {/* front leg (bent, driving forward) */}
    <path d="M96 138 L96 184 L82 200 Q78 207 88 208 L114 200 Q120 198 119 190 L122 140 Z" />
    {/* torso, leaning forward */}
    <path d="M66 78 Q104 64 138 96 Q150 110 130 132 Q98 152 74 132 Q54 106 66 78 Z" />
    {/* arms reaching forward (pushing) */}
    <path d="M112 96 L176 122 Q184 126 180 134 Q176 142 168 138 L108 120 Z" />
    {/* head */}
    <circle cx="80" cy="60" r="32" />
    {/* cap brim, sticking out to the left */}
    <path d="M50 56 Q44 44 80 40 L84 54 Q62 54 56 66 Z" />
    {/* thin white seam suggesting the cap edge (brand detail, not an outline) */}
    <path
      d="M54 54 Q76 36 110 56"
      fill="none"
      stroke={COLORS.white}
      strokeWidth={5}
      strokeLinecap="round"
    />
  </g>
);

/** Standalone character as its own <svg>. `size` = rendered width in px. */
export const RunnerCharacter: React.FC<{
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ color = COLORS.navy, size = 200, style }) => (
  <svg
    width={size}
    height={size * (210 / 200)}
    viewBox="0 0 200 210"
    style={style}
    aria-label="I-GoGo runner"
  >
    <RunnerGlyph color={color} />
  </svg>
);
