import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TRANSITION_FRAMES } from "../remotion/constants";

/* ============================================================
 *  <SceneWrapper /> — gives every scene a full-bleed background
 *  and a configurable entrance/exit transition.
 *
 *  Because <Series> places scenes back-to-back (no overlap), each
 *  scene plays its OWN half of the transition: the outgoing scene
 *  animates out over its last TRANSITION_FRAMES, and the incoming
 *  scene animates in over its first TRANSITION_FRAMES. Together
 *  they read as a single transition between the two scenes.
 * ============================================================ */

export type EnterTransition =
  | "none"
  | "fade-scale" // Scene 2 in  (matches Scene 1 -> 2)
  | "slide-left" // Scene 3 in  (matches Scene 2 -> 3)
  | "blur-wipe" // Scene 4 in  (matches Scene 3 -> 4)
  | "fade-up"; // Scene 5 in  (matches Scene 4 -> 5)

export type ExitTransition =
  | "none"
  | "fade-scale" // Scene 1 out
  | "slide-left" // Scene 2 out
  | "blur-wipe" // Scene 3 out
  | "fade-up"; // Scene 4 out

export const SceneWrapper: React.FC<{
  durationInFrames: number;
  backgroundColor: string;
  enter?: EnterTransition;
  exit?: ExitTransition;
  children: React.ReactNode;
}> = ({
  durationInFrames,
  backgroundColor,
  enter = "none",
  exit = "none",
  children,
}) => {
  const frame = useCurrentFrame();
  const t = TRANSITION_FRAMES;
  const outStart = durationInFrames - t;

  // 0 -> 1 across the entrance window; 1 the rest of the time.
  const inP = interpolate(frame, [0, t], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // 0 until the exit window starts, then 0 -> 1.
  const outP = interpolate(frame, [outStart, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let opacity = 1;
  let transform = "";
  let filter = "none";

  // --- entrance ---
  if (enter === "fade-scale") {
    opacity = inP;
    transform += ` scale(${interpolate(inP, [0, 1], [0.92, 1])})`;
  } else if (enter === "slide-left") {
    transform += ` translateX(${interpolate(inP, [0, 1], [100, 0])}%)`;
  } else if (enter === "blur-wipe") {
    opacity = inP;
    filter = `blur(${interpolate(inP, [0, 1], [24, 0])}px)`;
    transform += ` translateX(${interpolate(inP, [0, 1], [12, 0])}%)`;
  } else if (enter === "fade-up") {
    opacity = inP;
    transform += ` translateY(${interpolate(inP, [0, 1], [12, 0])}%)`;
  }

  // --- exit (only kicks in during the last TRANSITION_FRAMES) ---
  if (exit === "fade-scale") {
    opacity *= 1 - outP;
    transform += ` scale(${interpolate(outP, [0, 1], [1, 1.08])})`;
  } else if (exit === "slide-left") {
    transform += ` translateX(${interpolate(outP, [0, 1], [0, -100])}%)`;
  } else if (exit === "blur-wipe") {
    filter = `blur(${interpolate(outP, [0, 1], [0, 24])}px)`;
    transform += ` translateX(${interpolate(outP, [0, 1], [0, -12])}%)`;
    opacity *= 1 - outP * 0.5;
  } else if (exit === "fade-up") {
    opacity *= 1 - outP;
    transform += ` translateY(${interpolate(outP, [0, 1], [0, -12])}%)`;
  }

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity, transform, filter }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
