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
 *  SCENE 3 — "Rider Picks Up Package" (150–240, 3s)
 *  Gentle pan following the hand-off, a soft pulsing spotlight on
 *  the box, a store-sign flash, and a bottom-left caption.
 * ============================================================ */
export const Scene3Pickup: React.FC<{ durationInFrames: number }> = ({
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

  // Pan left -> right following the package handoff direction.
  const panX = interpolate(frame, [0, durationInFrames], [-10, 10]);

  // Package spotlight pulse: opacity 0.1 -> 0.25 -> 0.1 every 25 frames.
  const spotPhase = (frame % 25) / 25;
  const spotOpacity = interpolate(spotPhase, [0, 0.5, 1], [0.1, 0.25, 0.1]);

  // Store-sign flash at frame 0: opacity 0.4 -> 0 over 20 frames.
  const flashOpacity = interpolate(frame, [0, 20], [0.4, 0], {
    extrapolateRight: "clamp",
  });

  // Caption fades in at frame 40.
  const capOpacity = interpolate(frame, [40, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white, opacity: sceneOpacity }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img
          src={staticFile("scenes/Scene3.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            // slight scale so the pan never reveals an edge
            transform: `translateX(${panX}px) scale(1.05)`,
          }}
        />
      </div>

      {/* soft spotlight over the box (~50% x, 55% y) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "55%",
          width: 400,
          height: 400,
          marginLeft: -200,
          marginTop: -200,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255,255,255,${spotOpacity}) 0%, rgba(255,255,255,0) 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* store-sign highlight flash (top-right) */}
      <div
        style={{
          position: "absolute",
          left: "80%",
          top: "12%",
          width: 300,
          height: 100,
          marginLeft: -150,
          marginTop: -50,
          background: COLORS.white,
          opacity: flashOpacity,
          filter: "blur(8px)",
          borderRadius: 16,
          pointerEvents: "none",
        }}
      />

      {/* bottom-left caption */}
      <div
        style={{
          position: "absolute",
          bottom: "8%",
          left: "4%",
          opacity: capOpacity,
          background: "rgba(13,27,110,0.78)",
          color: COLORS.white,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 44,
          padding: "12px 28px",
          borderRadius: 999,
          pointerEvents: "none",
        }}
      >
        Picked up instantly
      </div>
    </AbsoluteFill>
  );
};
