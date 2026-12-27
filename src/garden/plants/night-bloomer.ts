import { smoothstep, TAU } from "../math";
import type { Painter, Stem } from "../painter";
import type { Plant } from "./types";

const STEMS = [
  { lean: -0.23, height: 0.42, width: 0.028, flower: 0.135 },
  { lean: 0.25, height: 0.54, width: 0.028, flower: 0.135 },
  { lean: 0, height: 0.74, width: 0.036, flower: 0.21 },
];

/** A cereus: plain by day, with flowers that open only after dark. */
export const nightBloomer: Plant = (painter, { x, y, height, growth }) => {
  if (growth <= 0.02) return;
  const rise = smoothstep(0, 0.6, growth);
  const open = smoothstep(0.35, 1, growth);

  const stems = STEMS.flatMap((stem): Stem[] => {
    const from = stem.width * height;
    const tip = { x: x + stem.lean * height, y: y - stem.height * height * rise };
    if (stem.lean === 0) return [{ x0: x, y0: y, x1: tip.x, y1: tip.y, from }];
    const bend = { x: x + stem.lean * height * 0.75, y: y - stem.height * height * 0.38 * rise };
    return [
      { x0: x, y0: y, x1: bend.x, y1: bend.y, from },
      { x0: bend.x, y0: bend.y, x1: tip.x, y1: tip.y, from },
    ];
  });
  painter.stems(stems, { ribs: true });

  for (const stem of STEMS) {
    const flowerX = Math.round(x + stem.lean * height);
    const flowerY = Math.round(y - stem.height * height * rise);
    drawFlower(painter, flowerX, flowerY, stem.flower * height * open);
  }
};

function drawFlower(painter: Painter, x: number, y: number, radius: number) {
  if (radius <= 2) return;
  const { bloom, bloomDark, sun, haloInner } = painter.palette;
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * TAU;
    const distance = radius * (1.35 + 0.35 * (i % 3));
    painter.put(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, haloInner);
  }
  painter.blossom(x, y, radius, { petals: 9, color: bloomDark, shade: bloomDark });
  painter.blossom(x, y, radius * 0.86, { petals: 9, turn: 0.35 });
  painter.blossom(x, y, radius * 0.5, { petals: 6, color: sun, shade: bloom });
}
