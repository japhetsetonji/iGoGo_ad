import React from "react";
import { COLORS } from "../theme";

/* ============================================================
 *  <Phone /> — geometric smartphone placeholder.
 *  Renders the device shell as SVG; `children` are laid over the
 *  screen area as normal DOM so you can animate a mock app UI.
 *  (Asset-swap marker lives at the JSX site below.)
 * ============================================================ */
export const Phone: React.FC<{
  width?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width = 360, children, style }) => {
  const height = width * (2 / 1); // 1:2 device aspect

  return (
    <div style={{ position: "relative", width, height, ...style }}>
      {/* TODO: Replace with actual iGoGo character asset */}
      <svg
        width={width}
        height={height}
        viewBox="0 0 200 400"
        style={{ position: "absolute", inset: 0 }}
        aria-label="phone"
      >
        {/* body */}
        <rect x="2" y="2" width="196" height="396" rx="34" fill={COLORS.black} />
        {/* screen */}
        <rect
          x="14"
          y="16"
          width="172"
          height="368"
          rx="22"
          fill={COLORS.white}
        />
        {/* notch */}
        <rect x="78" y="22" width="44" height="9" rx="4.5" fill={COLORS.black} />
      </svg>

      {/* Screen content area — children render here as DOM. */}
      <div
        style={{
          position: "absolute",
          left: width * (14 / 200),
          top: height * (32 / 400),
          width: width * (172 / 200),
          height: height * (352 / 400),
          borderRadius: width * (18 / 200),
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
};
