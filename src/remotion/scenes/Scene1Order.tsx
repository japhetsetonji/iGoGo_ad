import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  // Audio,
} from "remotion";
import { COLORS, FONT } from "../../theme";

/* ============================================================
 *  SCENE 1 — "Customer Orders" (0–90, 3s)
 *  Young man on a couch holding the I-GoGo app. Slow Ken Burns
 *  zoom toward the phone, a red pulse over the ORDER NOW button,
 *  and a two-line text overlay top-left.
 * ============================================================ */
export const Scene1Order: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Global fade in (6f) / out (6f).
  const fadeIn = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" },
  );
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  // Ken Burns: 1.0 -> 1.12, focal point toward the phone (65% / 55%).
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.12]);

  // Red pulse over the ORDER NOW button: scale 1 -> 1.4 -> 1 every 18 frames.
  const pulsePhase = (frame % 18) / 18;
  const pulseScale = interpolate(pulsePhase, [0, 0.5, 1], [1, 1.4, 1]);

  // Text overlay timings.
  const line1Op = interpolate(frame, [8, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2P = interpolate(frame, [35, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.white, opacity: sceneOpacity }}>
      {/* SFX SLOT — tap sound:
          <Audio src={staticFile("sounds/tap.mp3")} /> */}

      {/* image with Ken Burns zoom toward the phone */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img
          src={staticFile("scenes/Scene1.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom})`,
            transformOrigin: "65% 55%",
          }}
        />
      </div>

      {/* red pulse over the ORDER NOW button (~67% x, 72% y) */}
      <div
        style={{
          position: "absolute",
          left: "67%",
          top: "72%",
          width: 40,
          height: 40,
          marginLeft: -20,
          marginTop: -20,
          borderRadius: "50%",
          background: COLORS.red,
          opacity: 0.5,
          transform: `scale(${pulseScale})`,
          pointerEvents: "none",
        }}
      />

      {/* text overlay, top-left */}
      <div
        style={{
          position: "absolute",
          top: "7%",
          left: "4%",
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 12,
        }}
      >
        <div
          style={{
            opacity: line1Op,
            background: COLORS.navy,
            color: COLORS.white,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 44,
            padding: "12px 26px",
            borderRadius: 999,
          }}
        >
          Need something?
        </div>
        <div
          style={{
            opacity: line2P,
            transform: `translateY(${(1 - line2P) * 10}px)`,
            color: COLORS.red,
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 52,
            textShadow: "0 2px 10px rgba(255,255,255,0.6)",
            marginLeft: 8,
          }}
        >
          Just tap.
        </div>
      </div>
    </AbsoluteFill>
  );
};
