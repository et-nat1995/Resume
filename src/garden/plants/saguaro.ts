import { smoothstep } from "../math";
import type { Painter, Stem } from "../painter";
import type { Plant, Spot } from "./types";

const ARMS = [
  { side: -1, at: 0.3, length: 0.25, reach: 0.2 },
  { side: 1, at: 0.46, length: 0.36, reach: 0.2 },
  { side: -1, at: 0.66, length: 0.17, reach: 0.3 },
  { side: 1, at: 0.24, length: 0.22, reach: 0.3 },
];

/** Pass a flat color to draw a distant silhouette with no detail. */
export function drawSaguaro(painter: Painter, { x, y, height, growth }: Spot, arms: number, flat?: number) {
  if (growth <= 0.02) return;
  const radius = height * 0.078;
  const top = smoothstep(0, 0.6, growth) * height;
  const stems: Stem[] = [];
  const flowers: [x: number, y: number, radius: number][] = [];

  ARMS.slice(0, arms).forEach(({ side, at, length, reach }, i) => {
    const armGrowth = smoothstep(0.4 + i * 0.09, 0.8 + i * 0.06, growth);
    if (armGrowth <= 0 || height * at > top) return;
    const elbowX = x + side * height * reach * Math.min(1, armGrowth * 1.8);
    const elbowY = y - height * at;
    const tipY = elbowY - height * length * armGrowth;
    stems.push({ x0: x, y0: elbowY, x1: elbowX, y1: elbowY, from: radius * 0.66 });
    stems.push({ x0: elbowX, y0: elbowY, x1: elbowX, y1: tipY, from: radius * 0.72 });
    flowers.push([elbowX, tipY - radius * 0.7, radius * 0.75 * smoothstep(0.82, 1, growth)]);
  });

  stems.push({ x0: x, y0: y, x1: x, y1: y - top, from: radius });
  painter.stems(stems, { ribs: true, flat });
  if (flat !== undefined) return;

  for (const offset of [-0.7, 0.7, 0]) {
    const flowerY = y - top - radius * (1.05 - Math.abs(offset) * 0.4);
    flowers.push([x + offset * radius, flowerY, radius * 0.72 * smoothstep(0.78, 1, growth)]);
  }
  flowers.forEach(([fx, fy, size]) => painter.blossom(fx, fy, size));
}

export const youngSaguaro: Plant = (painter, spot) =>
  drawSaguaro(painter, { ...spot, height: spot.height * 1.5 }, 2);

export const saguaro: Plant = (painter, spot) => drawSaguaro(painter, spot, 3);

export const grandSaguaro: Plant = (painter, spot) => drawSaguaro(painter, spot, 4);
