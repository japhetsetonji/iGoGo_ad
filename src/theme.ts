/**
 * ============================================================
 *  I-GoGo BRAND THEME — single source of truth for colors.
 * ============================================================
 *
 *  These hex values are used directly inside the Remotion SVG
 *  components (SVG `fill`/`stroke` need real values, and the CLI
 *  render does not load `index.css`, so we cannot rely on CSS
 *  variables inside the video).
 *
 *  The SAME values are mirrored as CSS variables in
 *  `src/index.css` for the surrounding web-app chrome.
 *  To rebrand: change the values here AND in index.css.
 *  (Keep them in sync — they are intentionally duplicated so
 *   both the video render and the DOM stay correct.)
 */
export const COLORS = {
  navy: "#0D1B6E", // primary — character, backgrounds
  red: "#CC0000", // accent — CTA buttons, highlights
  white: "#FFFFFF", // text, negative space
  black: "#000000", // background where needed
} as const;

// Convenience type for components that accept a brand color.
export type BrandColor = (typeof COLORS)[keyof typeof COLORS];

// Shared font stack for all on-video text overlays.
// (Loaded via the Google Fonts <link> in index.html for the web Player.
//  Falls back to sans-serif in the Remotion CLI render if the network
//  font isn't available — see README for the @remotion/google-fonts option.)
export const FONT = "'Nunito', 'Poppins', sans-serif";
