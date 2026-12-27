import { color } from "./palette";
import type { Painter } from "./painter";

export type Pose = "stand" | "stride" | "pass";

const COLORS: Record<string, number> = {
  k: color("#2a1a22"), // hair
  s: color("#e8b08c"), // skin
  g: color("#14141c"), // glasses
  b: color("#5a3a32"), // beard
  w: color("#fbf6ea"), // shirt
  r: color("#e0333f"), // bow tie
  n: color("#2c4a86"), // jacket
  p: color("#22325c"), // trousers
  o: color("#1a1420"), // shoes
};

const BODY = [
  "....kkkkkk....",
  "...kkkkkkkk...",
  "..kkkkkkkkkk..",
  "..kkkkssssk...",
  "..kksssssss...",
  "..ksgggsggg...",
  "..ssgwgggwg...",
  "..ssgggsggg...",
  "...ssssssss...",
  "...bsssssbb...",
  "...bbbsssbb...",
  "....bbbbbb....",
  ".....sss......",
  "...nnwrrwnn...",
  "..nnnwrrwnnn..",
  "..nnnnwwnnnn..",
  "..nnnnwwnnnn..",
  "..nnnnnnnnnn..",
  "..ss.nnnn.ss..",
];

const LEGS: Record<Pose, string[]> = {
  stand: ["....pppppp....", "....pp..pp....", "....pp..pp....", "....pp..pp....", "....ooo.ooo..."],
  stride: ["....pppppp....", "...ppp..ppp...", "..ppp....pp...", "..pp......pp..", "..ooo.....ooo."],
  pass: ["....pppppp....", ".....pppp.....", ".....pppp.....", ".....pppp.....", ".....oooo....."],
};

const WIDTH = 14;

/** Draws Tamir with feet at (x, y). */
export function drawWalker(painter: Painter, x: number, y: number, scale: number, pose: Pose, facingLeft: boolean) {
  const rows = [...BODY, ...LEGS[pose]];
  const lift = pose === "pass" ? scale : 0;
  rows.forEach((row, rowIndex) => {
    for (let column = 0; column < WIDTH; column++) {
      const paint = COLORS[row[facingLeft ? WIDTH - 1 - column : column]];
      if (paint === undefined) continue;
      const left = x + (column - WIDTH / 2) * scale;
      const top = y - (rows.length - rowIndex) * scale - lift;
      for (let i = 0; i < scale * scale; i++) painter.put(left + (i % scale), top + Math.floor(i / scale), paint);
    }
  });
}
