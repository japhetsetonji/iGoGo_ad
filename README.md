# I-GoGo — Animated Ad (Remotion + React)

A motion-design advertisement for the **I-GoGo** delivery app, built with
[Remotion](https://www.remotion.dev/) and embedded live in the browser via the
Remotion **Player**. 15 seconds, 5 scenes, 30fps (450 frames), landscape 16:9.

Each scene is a full-frame illustration loaded from `public/` via Remotion's
`staticFile()`, animated with `spring` / `interpolate`. The original inline-SVG
placeholder components are still in `src/components/` as fallbacks/building
blocks. Runs fully offline (no external image URLs).

## Quick start

```bash
npm install
npm run dev          # opens the live ad in your browser (Remotion Player)
```

## Scripts

| script                    | what it does                                            |
| ------------------------- | ------------------------------------------------------- |
| `npm run dev`             | Vite dev server — live ad in the browser Player         |
| `npm run build`           | Builds the static web app to `/dist` for hosting        |
| `npm run preview`         | Serves the production build locally                     |
| `npm run remotion:studio` | Opens Remotion Studio (timeline editor)                 |
| `npm run remotion:render` | Renders the video to `out/igogo-ad.mp4`                 |

> `remotion:render` needs FFmpeg-capable Chrome Headless Shell, which Remotion
> downloads automatically on first render.

## Project structure

```
src/
├── App.tsx                 # web page that embeds the <Player>
├── main.tsx                # React entry for Vite
├── index.css               # web chrome + brand CSS variables
├── theme.ts                # ← brand COLORS (single source of truth)
├── assets/                 # logo / icons / sounds drop-in folders (+ originals)
├── components/             # reusable, animatable building blocks
│   ├── IGoGoLogo.tsx       # inline-SVG logo recreation
│   ├── RunnerCharacter.tsx # the navy mascot (rider/runner) + reusable glyph
│   ├── Motorbike.tsx       # mascot riding the delivery scooter
│   ├── Phone.tsx           # geometric phone shell w/ screen slot
│   ├── Store.tsx           # pickup location
│   ├── Package.tsx         # parcel
│   └── SceneWrapper.tsx    # per-scene background + transitions
└── remotion/
    ├── index.ts            # CLI entry (registerRoot)
    ├── Root.tsx            # registers the <Composition>
    ├── IGoGoAd.tsx         # main composition — sequences scenes with <Series>
    ├── constants.ts        # fps, size, scene durations, transition length
    └── scenes/
        ├── Scene1Order.tsx       # "The Order"
        ├── Scene2Notified.tsx    # "Rider Gets Notified"
        ├── Scene3Pickup.tsx      # "Pickup"
        ├── Scene4OnTheWay.tsx    # "On The Way"
        └── Scene5Delivery.tsx    # "Delivery & CTA"
```

## The 5 scenes

| # | Scene                | Frames    | Highlights                                              |
| - | -------------------- | --------- | ------------------------------------------------------- |
| 1 | The Order            | 0–90      | phone spring-in, app UI fade, tap ripple                |
| 2 | Rider Gets Notified  | 90–150    | bouncing notification badge, rider tilt                 |
| 3 | Pickup               | 150–240   | store drops in, rider runs in, parcel scale-pop         |
| 4 | On The Way           | 240–360   | looping skyline parallax, speed-trail blur streaks      |
| 5 | Delivery & CTA       | 360–450   | handoff, logo spring, tagline, CTA button               |

### Transitions (handled in `SceneWrapper.tsx`)

`<Series>` plays scenes back-to-back, so each scene animates its own half of
the transition (exit of one + entrance of the next):

- 1 → 2 fade + slight scale
- 2 → 3 slide left
- 3 → 4 speed blur wipe
- 4 → 5 fade up

## Assets

Scene art + logo live in `public/` (so `staticFile()` resolves them in both
the Player and the CLI render):

```
public/
├── igogo-logo.png            # <IGoGoLogo />
└── scenes/
    ├── Scene1.jpeg           # Scene 1 — The Order
    ├── Scene2.jpeg           # Scene 2 — Rider Gets Notified
    ├── Scene3.jpeg           # Scene 3 — Pickup
    ├── Scene4.jpeg           # Scene 4 — On The Way
    └── Scene5.jpeg           # Scene 5 — Delivery & CTA
```

To swap art: replace those files (keep the names, or update the
`staticFile("scenes/SceneN.jpeg")` strings in each scene). Originals are also
kept under `src/assets/`.

**Colors:** edit `src/theme.ts` (used by the video) and the matching CSS
variables in `src/index.css` (used by the web chrome).

**Audio:** put `.mp3` files in `public/sounds/`, then uncomment the
`<Audio src={staticFile("sounds/...")} />` lines (and the `Audio, staticFile`
imports) in `IGoGoAd.tsx` (music) and the relevant scene files (SFX).

## Brand

| token            | value     | use                          |
| ---------------- | --------- | ---------------------------- |
| `--igogo-navy`   | `#0D1B6E` | mascot, backgrounds          |
| `--igogo-red`    | `#CC0000` | CTA buttons, highlights      |
| `--igogo-white`  | `#FFFFFF` | text, negative space         |
| `--igogo-black`  | `#000000` | backgrounds where needed     |

Tagline: **Order. Ride. Delivered.**
