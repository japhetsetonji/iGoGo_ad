/**
 * Timing + layout constants for the I-GoGo ad.
 *
 * Total: 450 frames @ 30fps = 15 seconds.
 * Scene durations are summed into the composition length in Root.tsx.
 */
export const FPS = 30;

// Landscape 16:9 canvas — matches the scene illustration assets.
// Swap to 1080x1920 for a vertical/social cut.
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Per-scene durations (in frames). Sum === TOTAL_DURATION.
export const SCENE_DURATIONS = {
  scene1: 90, // "The Order"          (0–90,    3s)
  scene2: 90, // "Rider Gets Notified"(90–150,  2s)
  scene3: 90, // "Pickup"             (150–240, 3s)
  scene4: 120, // "On The Way"        (240–360, 4s)
  scene5: 160, // "Delivery & CTA"     (360–450, 3s)
} as const;

export const TOTAL_DURATION = Object.values(SCENE_DURATIONS).reduce(
  (a, b) => a + b,
  0,
); // 450

// How many frames each scene reserves for its entrance/exit transition.
export const TRANSITION_FRAMES = 15;
