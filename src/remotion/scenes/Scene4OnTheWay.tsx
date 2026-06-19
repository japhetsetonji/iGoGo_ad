import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { COLORS, FONT } from "../../theme";

/* ============================================================
 *  SCENE 4 — "Rider at Speed" (240–360, 4s)
 *  Background scrolls for a forward-motion feel, white speed
 *  lines streak right -> left on a loop, the rider bobs with road
 *  vibration, and a caption slides in top-left.
 * ============================================================ */

// 4 streak lines: [topPercent, widthFraction]; staggered 5f apart, 20f loop.
const STREAKS: Array<[number, number]> = [
  [20, 0.2],
  [35, 0.25],
  [60, 0.15],
  [75, 0.22],
];

export const Scene4OnTheWay: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const fadeIn = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" },
  );
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  // Forward-motion parallax: 0 -> -40px across the scene.
  const panX = interpolate(frame, [0, durationInFrames], [0, -40]);
  // Road-vibration bob: subtle 3px sine.
  const bobY = Math.sin(frame * 0.3) * 3;

  // Caption slides in from translateX -30 at frame 15.
  const capP = interpolate(frame, [15, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white, opacity: sceneOpacity }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img
          src={staticFile("scenes/Scene4.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            // scaled up so the scroll + bob never reveal the edges
            transform: `translate(${panX}px, ${bobY}px) scale(1.06)`,
          }}
        />
      </div>

      {/* additional speed lines, looping right -> left */}
      {STREAKS.map(([top, wFrac], i) => {
        const LOOP = 20;
        const phase = (((frame - i * 5) % LOOP) + LOOP) % LOOP / LOOP;
        const leftPct = interpolate(phase, [0, 1], [100, -20]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: `${top}%`,
              left: `${leftPct}%`,
              width: `${wFrac * 100}%`,
              height: 2,
              background: "rgba(255,255,255,0.5)",
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* top-left caption with red left-border accent */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          left: "4%",
          opacity: capP,
          transform: `translateX(${interpolate(capP, [0, 1], [-30, 0])}px)`,
          background: "rgba(13,27,110,0.72)",
          borderLeft: `8px solid ${COLORS.red}`,
          color: COLORS.white,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 44,
          padding: "12px 26px",
          pointerEvents: "none",
        }}
      >
        On the way to you!
      </div>
    </AbsoluteFill>
  );
};
