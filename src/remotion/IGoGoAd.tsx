import React from "react";
import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { COLORS } from "../theme";
import { SCENE_DURATIONS } from "./constants";
import { Scene1Order } from "./scenes/Scene1Order";
import { Scene2Notified } from "./scenes/Scene2Notified";
import { Scene3Pickup } from "./scenes/Scene3Pickup";
import { Scene4OnTheWay } from "./scenes/Scene4OnTheWay";
import { Scene5Delivery } from "./scenes/Scene5Delivery";

/* ============================================================
 *  <IGoGoAd /> — the full 15s ad.
 *  All five scenes are sequenced back-to-back with <Series>.
 *  Each scene owns its own entrance/exit transition (see
 *  SceneWrapper) so the cuts read as smooth transitions.
 * ============================================================ */
export const IGoGoAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
      {/* ============================================================
          BACKGROUND MUSIC
          The ad song plays across all five scenes for the full
          composition. It lives in public/sounds/ so staticFile()
          resolves it for both the web Player and the CLI render.
          `loop` keeps it covering the 15s even if the track is
          shorter; if it's longer it's simply cut at the ad's end.
          ============================================================ */}
      <Audio src={staticFile("sounds/igogo_ad_song.mp3")} volume={0.6} loop />


      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene1}>
          <Scene1Order durationInFrames={SCENE_DURATIONS.scene1} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene2}>
          <Scene2Notified durationInFrames={SCENE_DURATIONS.scene2} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene3}>
          <Scene3Pickup durationInFrames={SCENE_DURATIONS.scene3} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene4}>
          <Scene4OnTheWay durationInFrames={SCENE_DURATIONS.scene4} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene5}>
          <Scene5Delivery durationInFrames={SCENE_DURATIONS.scene5} />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
