export const TAU = Math.PI * 2;

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));

export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

/** Eases from 0 to 1 as value moves from start to end. */
export function smoothstep(start: number, end: number, value: number) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

/** The same seed always gives the same number, so the garden never reshuffles. */
export function seeded(seed: number) {
  const x = Math.sin(seed * 127.1 + 3.7) * 43758.5453;
  return x - Math.floor(x);
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

/** Ordered dithering offset from -0.5 to 0.5: the checkered blend of old games. */
export const dither = (x: number, y: number) => BAYER[(y & 3) * 4 + (x & 3)] - 0.5;
