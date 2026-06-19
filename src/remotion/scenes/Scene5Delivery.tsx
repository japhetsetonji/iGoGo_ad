import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  // Audio,
} from "remotion";
import { COLORS, FONT } from "../../theme";

/* ============================================================
 *  SCENE 5 — "Delivery and CTA" (360–450, 3s)
 *  Hand-off + happy customer. The logo + tagline are BAKED INTO
 *  the image (do not duplicate). Adds: entrance zoom/fade, extra
 *  sparkles, a shine that lights up the baked logo, and a
 *  separate pulsing CTA placed clear of the baked logo/tagline.
 * ============================================================ */

// Extra sparkles over the customer area (right side). [left, top, frame]
const SPARKLES: Array<{ left: string; top: string; f: number }> = [
  { left: "72%", top: "10%", f: 15 },
  { left: "86%", top: "18%", f: 22 },
  { left: "78%", top: "30%", f: 29 },
  { left: "89%", top: "40%", f: 36 },
  { left: "70%", top: "43%", f: 43 },
];

export const Scene5Delivery: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene fade-out (last 6f). Image has its own 10f fade-in below.
  const sceneOpacity = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" },
  );

  // Entrance: scale 0.95 -> 1.0 spring + opacity 0 -> 1 over first 10f.
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 80 } });
  const imgScale = interpolate(enter, [0, 1], [0.95, 1.0]);
  const imgOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Shine sweep at frame 60 across the bottom 35% (lights up baked logo).
  const shineX = interpolate(frame, [60, 85], [-100, 150], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shineVisible = frame >= 60 && frame <= 85;

  // CTA: appears at frame 80 (spring 0 -> 1.1 -> 1.0), then pulses.
  const ctaOpacity = interpolate(frame, [80, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaIntro = interpolate(frame, [80, 86, 92], [0, 1.1, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaPulse = interpolate((frame - 92) % 20, [0, 10, 20], [1.0, 1.04, 1.0]);
  const ctaScale = frame < 92 ? ctaIntro : ctaPulse;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.navy, opacity: sceneOpacity }}>
      {/* SFX SLOT — delivery chime:
          <Audio src={staticFile("sounds/chime.mp3")} /> */}

      {/* full-frame delivery image (logo + tagline are baked in) */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img
          src={staticFile("scenes/Scene5.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: imgOpacity,
            transform: `scale(${imgScale})`,
          }}
        />
      </div>

      {/* extra sparkles, staggered, alternating gold/white */}
      {SPARKLES.map((sp, i) => {
        const pop = interpolate(
          frame,
          [sp.f, sp.f + 6, sp.f + 12],
          [0, 1.3, 1.0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        return (
          <span
            key={i}
            style={{
              position: "absolute",
              left: sp.left,
              top: sp.top,
              fontSize: 44,
              lineHeight: 1,
              color: i % 2 === 0 ? "#FFD700" : COLORS.white,
              transform: `scale(${pop})`,
              textShadow: "0 0 8px rgba(255,255,255,0.6)",
              pointerEvents: "none",
            }}
          >
            ★
          </span>
        );
      })}

      {/* shine sweep over the bottom 35% (lights up the baked logo) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "35%",
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {shineVisible && (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${shineX}%`,
              width: "40%",
              background:
                "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%)",
              transform: "skewX(-18deg)",
            }}
          />
        )}
      </div>

      {/* separate CTA button — placed in the lower-mid band, ABOVE the
          baked-in logo/tagline so it never overlaps them */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "58%",
          transform: `translate(-50%, -50%) scale(${ctaScale})`,
          opacity: ctaOpacity,
          background: COLORS.red,
          color: COLORS.white,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 46,
          padding: "18px 44px",
          borderRadius: 999,
          boxShadow: "0 16px 44px rgba(204,0,0,0.5)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
        }}
      >
        Download the App →
      </div>
    </AbsoluteFill>
  );
};
