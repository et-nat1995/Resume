import { smoothstep } from "../math";
import type { Plant } from "./types";

const AGAVE_LEAVES = [-1.3, 1.3, -0.95, 0.95, -0.6, 0.6, -0.28, 0.28, 0];

export const agave: Plant = (painter, { x, y, height, growth }) => {
  const size = height * growth;
  if (size < 2) return;
  for (const angle of AGAVE_LEAVES) {
    const length = size * (1 - 0.2 * Math.abs(angle));
    const tip = { x1: x + Math.sin(angle) * length, y1: y - Math.cos(angle) * length };
    painter.stems([{ x0: x + angle * size * 0.08, y0: y, ...tip, from: size * 0.1, to: 0.3 }]);
  }
};

export const barrelCactus: Plant = (painter, { x, y, height, growth }) => {
  const radius = height * 0.5 * growth;
  if (radius < 1) return;
  painter.oval(x, y - radius * 0.85, radius * 0.95, radius, { texture: "ribs" });
  for (const offset of [-0.45, 0.45, 0]) {
    const flowerY = y - radius * 1.8 + Math.abs(offset) * radius * 0.3;
    painter.blossom(x + offset * radius, flowerY, radius * 0.32 * smoothstep(0.7, 1, growth));
  }
};
