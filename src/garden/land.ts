import type { View } from "./layout";
import { clamp, seeded } from "./math";
import type { Painter } from "./painter";
import { agave, barrelCactus } from "./plants/small-plants";
import { drawSaguaro } from "./plants/saguaro";

type Ridge = {
  color: number;
  edge: number;
  /** Height of the skyline and its bumps, as a share of the visible screen. */
  base: number;
  bumps: number;
  /** How fast the ridge slides past: 0 is fixed, 1 moves with the ground. */
  drift: number;
  seed: number;
  /** Draws flat-topped mesas with a line of rock in this color. */
  strata?: number;
};

/** Paints one ridge and returns its skyline. */
function drawRidge({ pixels, width, height }: Painter, ridge: Ridge, view: View) {
  const { color, edge, seed, strata } = ridge;
  const slide = Math.round(view.camera * ridge.drift);
  const skyline = (x: number) => {
    const u = ((x + slide) / Math.max(width, 200)) * 6 + seed;
    const bump =
      strata === undefined
        ? Math.sin(u) * 0.5 + Math.sin(u * 2.3 + seed) * 0.3 + Math.sin(u * 0.61) * 0.4
        : clamp(Math.sin(u * 0.9) * 1.9, -0.5, 0.75) + clamp(Math.sin(u * 2.1 + 1) * 2, -0.3, 0.4) * 0.5;
    return Math.round((ridge.base - bump * ridge.bumps) * view.visibleHeight - view.dig);
  };
  for (let x = 0; x < width; x++) {
    const top = skyline(x);
    for (let y = Math.max(0, top); y < height; y++) {
      const depth = y - top;
      const isRock = depth === 5 || (depth === 6 && ((x + slide) & 3) < 2);
      pixels[y * width + x] = depth < 1 ? edge : strata !== undefined && isRock ? strata : color;
    }
  }
  return skyline;
}

export function drawHorizon(painter: Painter, view: View) {
  const { haloMiddle, mesa, hills, dunes } = painter.palette;
  const mesas = { color: mesa, edge: haloMiddle, base: 0.67, bumps: 0.055, drift: 0.12, seed: 1.2, strata: hills };
  const cactusHills = { color: hills, edge: mesa, base: 0.725, bumps: 0.035, drift: 0.3, seed: 4.1 };
  const nearDunes = { color: dunes, edge: hills, base: 0.785, bumps: 0.022, drift: 0.6, seed: 2.2 };

  drawRidge(painter, mesas, view);
  const skyline = drawRidge(painter, cactusHills, view);
  for (let i = 0; i < 16; i++) {
    const x = Math.round(i * view.spacing * 0.19 + seeded(i + 9) * 20) - Math.round(view.camera * cactusHills.drift);
    if (x < -20 || x > view.width + 20) continue;
    const height = view.plantSize * (0.14 + 0.1 * seeded(i));
    drawSaguaro(painter, { x, y: skyline(x) + 2, height, growth: 1 }, 2 + (i % 2), hills);
  }
  drawRidge(painter, nearDunes, view);
}

/** Height of the ground at a distance along the walk. */
export const groundAt = (worldX: number, view: View) =>
  view.groundY - Math.round(view.dig) + Math.round(Math.sin(worldX / 52) * 2.2 + Math.sin(worldX / 17) * 0.8);

export function drawGround({ pixels, width, height, palette }: Painter, view: View) {
  for (let x = 0; x < width; x++) {
    const worldX = x + view.left;
    const top = groundAt(worldX, view);
    for (let y = Math.max(0, top); y < height; y++) {
      const speck = seeded(worldX * 13.7 + (y + Math.round(view.dig)) * 71.3);
      const isSoil = y === top || speck > 0.985 || (y - top < 4 && speck > 0.6);
      pixels[y * width + x] = isSoil ? palette.soil : palette.ground;
    }
  }
}

/** Scatters small plants along the walk, leaving room around each chapter's plant. */
export function drawUndergrowth(painter: Painter, growth: number, places: number, view: View) {
  const { spacing, plantSize, width, left } = view;
  for (let i = 0; i < 34; i++) {
    const worldX = Math.round(((i / 33) * 1.24 - 0.17) * spacing * (places - 0.8) + seeded(i) * 15);
    const x = worldX - left;
    const nearestPlace = clamp(Math.round(worldX / spacing), 0, places - 1) * spacing;
    if (x < -40 || x > width + 40 || Math.abs(worldX - nearestPlace) < plantSize * 0.38) continue;
    const plant = i % 3 === 2 ? agave : barrelCactus;
    const y = groundAt(worldX, view) + 2 + Math.round(seeded(i + 7) * 4);
    plant(painter, { x, y, height: plantSize * (0.12 + 0.09 * seeded(i + 5)), growth });
  }
}
