import type { Layout } from "../layout";
import { BURIED_SURFACE } from "../layout";
import { mix, seeded, smoothstep } from "../math";
import type { Painter, Stem } from "../painter";
import { color } from "../palette";

type Point = { x: number; y: number };

const ROOT = color("#dda06f");
const ROOT_SHADE = color("#94504a");
const PEBBLE = color("#6d3a63");
const SEGMENTS = 9;

/** Where each skill's root ends once the camera is underground, in art pixels. */
export function rootTips(count: number, layout: Layout): Point[] {
  const { width, visibleHeight, compact, anchorX } = layout;
  const surface = visibleHeight * BURIED_SURFACE;
  const depth = visibleHeight * (compact ? 0.52 : 0.76);
  const spread = width * (compact ? 0.27 : 0.17);
  const rows = Math.ceil(count / 2);
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / 2);
    const isTaproot = i === count - 1 && count % 2 === 1;
    const side = isTaproot ? 0 : i % 2 === 0 ? -1 : 1;
    const stagger = side === 1 ? 0.06 : 0;
    return {
      x: anchorX + side * spread * (0.86 + 0.14 * seeded(i + 3)),
      y: surface + depth * (isTaproot ? 1 : 0.2 + (row / rows) * 0.86 + stagger),
    };
  });
}

/** Early skills root first, and later ones branch off below them. */
export const rootGrowth = (index: number, count: number, growth: number) => {
  const start = (index / count) * 0.6;
  return smoothstep(start, start + 0.4, growth);
};

export function drawRoots(painter: Painter, tips: Point[], trunk: Point, growth: number, thickness: number) {
  drawPebbles(painter, trunk);
  if (growth <= 0) return;
  tips.forEach((tip, i) => {
    const reach = rootGrowth(i, tips.length, growth);
    const isTaproot = tip.x === trunk.x;
    const fork = { x: trunk.x, y: mix(trunk.y, tip.y, isTaproot ? 0.5 : 0.62) };
    const width = thickness * (1 - (i / tips.length) * 0.45);
    const stems = rootPath(trunk, fork, tip, reach, width, i);
    painter.stems(stems.map((stem) => ({ ...stem, x0: stem.x0 + 1, x1: stem.x1 + 1, y0: stem.y0 + 1, y1: stem.y1 + 1 })), { flat: ROOT_SHADE });
    painter.stems(stems, { flat: ROOT });
  });
}

/** A curve from the trunk, down past the fork, out to the tip, with a natural wobble. */
function rootPath(start: Point, fork: Point, tip: Point, reach: number, width: number, seed: number): Stem[] {
  const pointAt = (t: number): Point => {
    const wobble = Math.sin(t * 11 + seed * 2) * width * 0.5 * Math.sin(t * Math.PI);
    return {
      x: mix(mix(start.x, fork.x, t), mix(fork.x, tip.x, t), t) + wobble,
      y: mix(mix(start.y, fork.y, t), mix(fork.y, tip.y, t), t) + wobble,
    };
  };
  return Array.from({ length: SEGMENTS }, (_, i) => {
    const from = (i / SEGMENTS) * reach;
    const to = ((i + 1) / SEGMENTS) * reach;
    const a = pointAt(from);
    const b = pointAt(to);
    return { x0: a.x, y0: a.y, x1: b.x, y1: b.y, from: mix(width, 0.6, from), to: mix(width, 0.6, to) };
  });
}

function drawPebbles(painter: Painter, trunk: Point) {
  for (let i = 0; i < 26; i++) {
    const x = trunk.x + (seeded(i + 20) - 0.6) * painter.width * 1.5;
    const y = trunk.y + 12 + seeded(i + 60) * painter.height * 0.9;
    const size = 1 + seeded(i + 90) * 2.2;
    painter.stems([{ x0: x, y0: y, x1: x + size * 1.6, y1: y, from: size }], { flat: PEBBLE });
  }
}
