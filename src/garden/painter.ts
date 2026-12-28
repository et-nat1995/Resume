import { clamp, dither, mix } from "./math";
import { POLLEN, type Palette } from "./palette";

/** A tapered, round-ended stroke from (x0, y0) to (x1, y1). */
export type Stem = { x0: number; y0: number; x1: number; y1: number; from: number; to?: number };

type StemStyle = { ribs?: boolean; flat?: number };
type OvalStyle = { angle?: number; texture?: "spines" | "ribs" };
type BlossomStyle = { petals?: number; color?: number; shade?: number; turn?: number };

/**
 * Draws straight into a small pixel buffer, with no smoothing.
 * Every coordinate is in art pixels, which the browser scales up.
 */
export class Painter {
  palette!: Palette;

  constructor(
    readonly pixels: Uint32Array,
    readonly width: number,
    readonly height: number,
  ) {}

  put(x: number, y: number, color: number) {
    x = Math.floor(x);
    y = Math.floor(y);
    if (x >= 0 && y >= 0 && x < this.width && y < this.height) this.pixels[y * this.width + x] = color;
  }

  /** Picks a leaf tone from how directly the light hits, dithered at the seams. */
  private leafTone(light: number, x: number, y: number) {
    const level = light + dither(x, y) * 0.35;
    if (level > 0.42) return this.palette.leafLight;
    return level < -0.32 ? this.palette.leafDark : this.palette.leaf;
  }

  /** Visits each on-screen pixel within `radius` of a box. */
  private scan(x0: number, y0: number, x1: number, y1: number, radius: number, visit: (x: number, y: number) => void) {
    const right = Math.min(this.width - 1, Math.max(x0, x1) + radius);
    const bottom = Math.min(this.height - 1, Math.max(y0, y1) + radius);
    for (let y = Math.max(0, Math.floor(Math.min(y0, y1) - radius)); y <= bottom; y++) {
      for (let x = Math.max(0, Math.floor(Math.min(x0, x1) - radius)); x <= right; x++) visit(x, y);
    }
  }

  /** Draws stems as one shape: all outlines first, so joints stay clean. */
  stems(stems: Stem[], { ribs = false, flat }: StemStyle = {}) {
    if (flat === undefined) stems.forEach((stem) => this.stem(stem, 1, () => this.palette.outline));
    stems.forEach((stem) =>
      this.stem(stem, 0, (x, y, light, side, radius) => {
        if (flat !== undefined) return flat;
        if (ribs && radius > 2 && Math.abs(Math.round(side) + 99) % 3 === 0) return this.palette.leafDark;
        return this.leafTone(light, x, y);
      }),
    );
  }

  private stem(
    { x0, y0, x1, y1, from, to = from }: Stem,
    grow: number,
    colorAt: (x: number, y: number, light: number, side: number, radius: number) => number,
  ) {
    const vx = x1 - x0;
    const vy = y1 - y0;
    const lengthSquared = vx * vx + vy * vy || 1e-6;
    const length = Math.sqrt(lengthSquared);
    this.scan(x0, y0, x1, y1, Math.max(from, to) + 2, (x, y) => {
      const along = clamp(((x - x0) * vx + (y - y0) * vy) / lengthSquared);
      const dx = x - x0 - vx * along;
      const dy = y - y0 - vy * along;
      const radius = mix(from, to, along);
      // This runs for every pixel, and Math.hypot is much slower.
      if (Math.sqrt(dx * dx + dy * dy) > radius + grow) return;
      const side = ((x - x0) * vy - (y - y0) * vx) / length;
      const light = (-dx * 0.85 - dy * 0.4) / Math.max(radius, 1);
      this.pixels[y * this.width + x] = colorAt(x, y, light, side, radius);
    });
  }

  oval(cx: number, cy: number, rx: number, ry: number, { angle = 0, texture }: OvalStyle = {}) {
    if (ry < 0.6) return;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    this.scan(cx, cy, cx, cy, Math.max(rx, ry) + 2, (x, y) => {
      const dx = x - cx;
      const dy = y - cy;
      const u = dx * cos + dy * sin;
      const v = dy * cos - dx * sin;
      const edge = Math.hypot(u / rx, v / ry);
      if (edge > 1) {
        if (Math.hypot(u / (rx + 1), v / (ry + 1)) <= 1) this.put(x, y, this.palette.outline);
        return;
      }
      const light = ((-dx / rx) * 0.75 - (dy / ry) * 0.5) * (edge > 0.55 ? 1 : 0.6);
      let color = this.leafTone(light, x, y);
      if (texture === "spines" && edge < 0.85 && isSpine(u, v)) {
        color = color === this.palette.leafLight ? this.palette.leafDark : this.palette.leafLight;
      }
      if (texture === "ribs" && isRib(u, v, rx, ry)) color = this.palette.leafDark;
      this.put(x, y, color);
    });
  }

  blossom(cx: number, cy: number, radius: number, style: BlossomStyle = {}) {
    const { petals = 5, color = this.palette.bloom, shade = this.palette.bloomDark, turn = 0 } = style;
    if (radius < 0.8) return;
    if (radius < 1.8) {
      this.put(cx, cy, color);
      this.put(cx - 1, cy, color);
      this.put(cx + 1, cy, shade);
      this.put(cx, cy - 1, color);
      return;
    }
    this.scan(cx, cy, cx, cy, radius, (x, y) => {
      const distance = Math.hypot(x - cx, y - cy);
      const petal = Math.cos((Math.atan2(y - cy, x - cx) + turn) * petals);
      if (distance > radius * (0.74 + 0.26 * petal)) return;
      const inShade = petal < -0.45 || distance < radius * 0.38;
      this.put(x, y, distance < Math.max(1, radius * 0.26) ? POLLEN : inShade ? shade : color);
    });
  }
}

/** A staggered grid of dots, like the spines on a prickly pear. */
function isSpine(u: number, v: number) {
  const row = Math.abs(Math.round(v) + 80);
  const stagger = row % 8 === 0 ? 2 : 0;
  return row % 4 === 0 && Math.abs(Math.round(u) + 80 + stagger) % 4 === 0;
}

/** Four curved grooves that follow the roundness of a barrel cactus. */
function isRib(u: number, v: number, rx: number, ry: number) {
  const across = u / Math.sqrt(Math.max(0.05, 1 - (v / ry) ** 2)) / rx;
  return [-0.66, -0.22, 0.22, 0.66].some((rib) => Math.abs(across - rib) * rx < 0.55);
}
