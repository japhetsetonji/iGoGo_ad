import React from "react";
import { Img, staticFile } from "remotion";

/* ============================================================
 *  <IGoGoLogo /> — the real brand logo (navy runner + red
 *  "I-GO / GO" block) loaded from public/igogo-logo.png.
 *  `height` controls the rendered size (aspect ratio preserved).
 * ============================================================ */
export const IGoGoLogo: React.FC<{
  height?: number;
  style?: React.CSSProperties;
}> = ({ height = 80, style }) => (
  <Img
    src={staticFile("igogo-logo.png")}
    style={{ height, width: "auto", ...style }}
  />
);
