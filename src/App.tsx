import { Player } from "@remotion/player";
import { IGoGoAd } from "./remotion/IGoGoAd";
import { FPS, WIDTH, HEIGHT, TOTAL_DURATION } from "./remotion/constants";

/* ============================================================
 *  App.tsx — the hostable web page.
 *  Embeds the Remotion <Player> so the ad plays live in the
 *  browser. `npm run dev` opens this; `npm run build` bundles it.
 * ============================================================ */
export default function App() {
  return (
    <div className="page">
      <main className="stage">
        <div className="player-frame">
          <Player
            component={IGoGoAd}
            durationInFrames={TOTAL_DURATION}
            fps={FPS}
            compositionWidth={WIDTH}
            compositionHeight={HEIGHT}
            // The frame is sized to the video's exact 16:9 ratio, so the
            // Player fills it edge-to-edge with no letterboxing.
            style={{ width: "100%", height: "100%" }}
            // No controls / no click-to-play: the ad just plays itself.
            autoPlay
            loop
            // Muted is required for browsers to allow unattended autoplay.
            initiallyMuted
          />
        </div>
      </main>
    </div>
  );
}
