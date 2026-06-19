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
 *  SCENE 2 — "Rider Gets Notification" (90–150, 2s)
 *  The full scene stays static (no slicing across the mascot).
 *  A push-notification card pops up over it, rings ripple from
 *  the card, and a bottom pill announces the order.
 * ============================================================ */

const BG = "#E8F0FF";
// Card center, in full-frame coordinates — anchors the ripple rings.
const CARD_X = "63%";
const CARD_Y = "30%";

export const Scene2Notified: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp" },
  );
  const sceneOpacity = Math.min(fadeIn, fadeOut);

  // Notification card pops in (scale 0 -> overshoot -> 1) at frame 6.
  const popScale = spring({
    frame: frame - 6,
    fps,
    config: { damping: 11, stiffness: 130 },
  });

  // Bell shake at frame 20: -8 -> 8 -> -5 -> 5 -> 0 over ~15 frames.
  const shake =
    frame < 20
      ? 0
      : interpolate(frame, [20, 21, 24, 28, 32, 35], [0, -8, 8, -5, 5, 0], {
          extrapolateRight: "clamp",
        });

  // Two expanding rings from the card center.
  const ring = (start: number) => {
    const p = interpolate(frame, [start, start + 25], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return { scale: interpolate(p, [0, 1], [0.8, 2.0]), opacity: interpolate(p, [0, 1], [0.4, 0]) };
  };
  const rings = [ring(10), ring(25)];

  // Bottom text springs up from translateY 20 at frame 30.
  const textP = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BG, opacity: sceneOpacity }}>
      {/* SFX SLOT — notification ping:
          <Audio src={staticFile("sounds/ping.mp3")} /> */}

      {/* full static scene — the mascot is never sliced */}
      <Img
        src={staticFile("scenes/Scene2.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* expanding rings from the card center */}
      {rings.map((r, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: CARD_X,
            top: CARD_Y,
            width: 220,
            height: 220,
            marginLeft: -110,
            marginTop: -110,
            borderRadius: "50%",
            border: `5px solid ${COLORS.red}`,
            opacity: r.opacity,
            transform: `scale(${r.scale})`,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* pop-up notification card */}
      <div
        style={{
          position: "absolute",
          left: CARD_X,
          top: CARD_Y,
          transform: `translate(-50%, -50%) scale(${popScale}) rotate(${shake}deg)`,
          transformOrigin: "center",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          gap: 22,
          background: COLORS.white,
          borderRadius: 28,
          padding: "26px 34px",
          width: 540,
          boxShadow: "0 24px 60px rgba(13,27,110,0.28)",
        }}
      >
        {/* app icon badge */}
        <div
          style={{
            flex: "0 0 auto",
            width: 84,
            height: 84,
            borderRadius: 22,
            background: COLORS.navy,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 46,
          }}
        >
          🔔
        </div>

        {/* text */}
        <div style={{ fontFamily: FONT, lineHeight: 1.2 }}>
          <div
            style={{
              fontWeight: 800,
              fontSize: 30,
              color: COLORS.navy,
            }}
          >
            New order incoming!
          </div>
          <div
            style={{
              fontWeight: 600,
              fontSize: 24,
              color: COLORS.red,
              marginTop: 4,
            }}
          >
          </div>
        </div>
      </div>

      {/* bottom-center pill */}
      <div
        style={{
          position: "absolute",
          bottom: "8%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: textP,
          transform: `translateY(${interpolate(textP, [0, 1], [20, 0])}px)`,
        }}
      >
        <div
          style={{
            background: COLORS.navy,
            color: COLORS.white,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 46,
            padding: "14px 34px",
            borderRadius: 999,
          }}
        >
          New order incoming!
        </div>
      </div>
    </AbsoluteFill>
  );
};
