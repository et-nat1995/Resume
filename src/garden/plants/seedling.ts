import { smoothstep } from "../math";
import type { Plant } from "./types";

const LEAVES = [
  { side: -1, at: 0.5, length: 0.18 },
  { side: 1, at: 0.62, length: 0.17 },
  { side: -1, at: 1, length: 0.36 },
  { side: 1, at: 1, length: 0.42 },
];

export const seedling: Plant = (painter, { x, y, height, growth }) => {
  if (growth <= 0.02) return;
  const stem = height * 0.5 * smoothstep(0, 0.7, growth);
  const unfurl = smoothstep(0.3, 1, growth);
  painter.stems([{ x0: x, y0: y - 1, x1: x, y1: y - stem, from: height * 0.018 + 0.5 }]);

  for (const { side, at, length } of LEAVES) {
    const angle = side * (1.4 - 0.4 * unfurl);
    const size = height * length * unfurl;
    if (size < 2) continue;
    const pointAt = (t: number) => [x + Math.sin(angle) * size * t, y - stem * at - Math.cos(angle) * size * t] as const;
    painter.oval(...pointAt(0.5), size * 0.24, size * 0.52, { angle });
    for (let t = 0.15; t < 0.85; t += 0.5 / size) painter.put(...pointAt(t), painter.palette.leafDark);
  }
};
