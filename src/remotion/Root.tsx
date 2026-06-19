import React from "react";
import { Composition } from "remotion";
import { IGoGoAd } from "./IGoGoAd";
import { FPS, WIDTH, HEIGHT, TOTAL_DURATION } from "./constants";

/* ============================================================
 *  RemotionRoot — registers the composition(s).
 *  Used by Remotion Studio and the render CLI.
 *  The web Player in App.tsx renders <IGoGoAd /> directly and
 *  passes the same dimensions/duration.
 * ============================================================ */
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="IGoGoAd"
      component={IGoGoAd}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
