import type { Layout, View } from "./layout";
import { dither, mix, seeded, smoothstep } from "./math";
import { CRATER } from "./palette";
import type { Painter } from "./painter";

type Point = { x: number; y: number };
export type Sun = Point & { radius: number };

/** Sun position at each chapter, as a share of the visible screen. The last is the moon. */
export const SUN_PATH: Point[] = [
  { x: 0.74, y: 0.5 },
  { x: 0.84, y: 0.27 },
  { x: 0.68, y: 0.2 },
  { x: 0.78, y: 0.56 },
  { x: 0.78, y: 0.56 },
  { x: 0.86, y: 0.22 },
];
/** On phones the sun stays below the words. */
export const COMPACT_SUN_PATH: Point[] = [
  { x: 0.74, y: 0.5 },
  { x: 0.8, y: 0.46 },
  { x: 0.72, y: 0.46 },
  { x: 0.76, y: 0.56 },
  { x: 0.76, y: 0.56 },
  { x: 0.78, y: 0.45 },
];
const BELOW_HORIZON = 1.15;

const CRATERS = [
  { x: -0.35, y: -0.25, radius: 0.2 },
  { x: 0.3, y: 0.2, radius: 0.26 },
  { x: -0.15, y: 0.5, radius: 0.13 },
  { x: 0.35, y: -0.45, radius: 0.11 },
];

/** Finds the sun, or the moon once the sun has set on the final walk. */
export function sunAt(step: number, progress: number, sunrise: number, view: View): Sun {
  const path = view.compact ? COMPACT_SUN_PATH : SUN_PATH;
  const from = path[step];
  const to = path[step + 1];
  const travel = smoothstep(0.2, 1, progress);
  let x = mix(from.x, to.x, travel);
  let y = mix(from.y, to.y, travel);
  if (step === path.length - 2) {
    const setting = progress < 0.6;
    x = setting ? from.x : to.x;
    y = setting
      ? mix(from.y, BELOW_HORIZON, smoothstep(0.2, 0.6, progress))
      : mix(BELOW_HORIZON, to.y, smoothstep(0.6, 1, progress));
  }
  return {
    x: Math.round(x * view.width),
    y: Math.round(mix(1.05, y, sunrise) * view.visibleHeight - view.dig),
    radius: Math.min(view.width, view.visibleHeight) * (view.compact ? 0.13 : 0.12),
  };
}

/** Fills the screen with the sun and three dithered rings of light. */
export function drawSky({ pixels, width, height, palette }: Painter, sun: Sun) {
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // This runs for every pixel, and Math.hypot is much slower.
      const distance = Math.sqrt((x - sun.x) ** 2 + (y - sun.y) ** 2) / sun.radius;
      const ring = distance + dither(x, y) * 0.9;
      let color = palette.sky;
      if (distance <= 1) color = palette.sun;
      else if (ring < 2) color = palette.haloInner;
      else if (ring < 3.3) color = palette.haloMiddle;
      else if (ring < 4.8) color = palette.haloOuter;
      pixels[y * width + x] = color;
    }
  }
}

export function drawCraters(painter: Painter, { x, y, radius }: Sun) {
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const inside = CRATERS.some((c) => Math.hypot(dx / radius - c.x, dy / radius - c.y) < c.radius);
      if (inside) painter.put(x + dx, y + dy, CRATER);
    }
  }
}

export function drawStars(painter: Painter, sun: Sun, night: number, layout: Layout) {
  const { width, visibleHeight, compact, groundY } = layout;
  for (let i = 0; i < 90; i++) {
    if (seeded(i + 70) > night) continue;
    const x = Math.floor(seeded(i + 200) * width);
    const y = Math.floor(seeded(i + 400) * groundY * 0.8);
    const behindMoon = Math.hypot(x - sun.x, y - sun.y) < sun.radius + 2;
    const behindWords = compact ? y < visibleHeight * 0.42 : x < width * 0.6 && y < visibleHeight * 0.62;
    if (behindMoon || behindWords) continue;
    painter.put(x, y, painter.palette.sun);
  }
}
