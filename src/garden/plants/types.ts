import type { Painter } from "../painter";

export type Spot = {
  x: number;
  y: number;
  /** Full-grown height in art pixels. */
  height: number;
  /** 0 is bare ground, 1 is in full bloom. */
  growth: number;
};

export type Plant = (painter: Painter, spot: Spot) => void;
