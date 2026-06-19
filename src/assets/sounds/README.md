# sounds/

Audio drop-in slots. Remotion's `<Audio>` resolves files via
`staticFile("...")`, which serves from the **`/public`** folder — so the
actual playable files must live in `public/sounds/`, not here. Keep source
files / notes here if you like.

Expected files (wire-up points are already commented in the code):

| file                     | used in                                  |
| ------------------------ | ---------------------------------------- |
| `public/sounds/music.mp3`| background music — `src/remotion/IGoGoAd.tsx` |
| `public/sounds/tap.mp3`  | tap SFX — `Scene1Order.tsx`              |
| `public/sounds/ping.mp3` | notification ping — `Scene2Notified.tsx` |
| `public/sounds/chime.mp3`| delivery chime — `Scene5Delivery.tsx`    |

To enable: add the mp3 to `public/sounds/`, then uncomment the matching
`<Audio src={staticFile("sounds/...")} />` line (and the `Audio, staticFile`
import at the top of that file).
