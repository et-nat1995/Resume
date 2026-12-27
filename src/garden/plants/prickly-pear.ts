import { smoothstep } from "../math";
import type { Plant } from "./types";

type Pad = { x: number; y: number; radius: number; angle: number; sprouts: number };
type Point = { x: number; y: number };

/** Where the next pad, or a flower, attaches. */
const tipOf = ({ x, y, radius, angle }: Pad): Point => ({
  x: x + Math.sin(angle) * radius * 1.95,
  y: y - Math.cos(angle) * radius * 1.95,
});

export const pricklyPear: Plant = (painter, { x, y, height, growth }) => {
  const unit = height * 0.165;
  const padOn = (base: Point, dx: number, dy: number, size: number, angle: number, sprouts: number): Pad => ({
    x: base.x + dx * unit,
    y: base.y + dy * unit,
    radius: size * unit,
    angle,
    sprouts,
  });

  const trunk = padOn({ x, y }, 0, 0.2, 1.2, 0, 0);
  const left = padOn(tipOf(trunk), -0.5, 0.25, 1.02, -0.62, 0.2);
  const right = padOn(tipOf(trunk), 0.5, 0.2, 1.05, 0.55, 0.26);
  const crown = [
    padOn(tipOf(left), -0.1, 0.2, 0.8, -1, 0.42),
    padOn(tipOf(right), 0.1, 0.2, 0.84, 1.05, 0.5),
    padOn(tipOf(left), 0.2, 0.15, 0.86, 0.05, 0.46),
    padOn(tipOf(right), -0.15, 0.15, 0.92, 0.12, 0.54),
  ];

  for (const pad of [trunk, left, right, ...crown]) {
    const size = pad.radius * smoothstep(pad.sprouts, pad.sprouts + 0.32, growth);
    const centerX = pad.x + Math.sin(pad.angle) * size;
    const centerY = pad.y - Math.cos(pad.angle) * size;
    painter.oval(centerX, centerY, size * 0.76, size * 1.05, { angle: pad.angle, texture: "spines" });
  }
  crown.forEach((pad, i) => {
    const tip = tipOf(pad);
    painter.blossom(tip.x, tip.y, unit * 0.5 * smoothstep(0.72 + i * 0.04, 0.9 + i * 0.03, growth));
  });
};
