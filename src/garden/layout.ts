import { clamp } from "./math";

/** Sizes for the current window, in art pixels unless noted. */
export type Layout = {
  /** CSS pixels per art pixel. */
  scale: number;
  width: number;
  height: number;
  /** Height that is always in view, even while a phone toolbar shows. */
  visibleHeight: number;
  compact: boolean;
  groundY: number;
  /** Walking distance between two chapters. */
  spacing: number;
  /** Where on screen a chapter's plant stands. */
  anchorX: number;
  plantSize: number;
};

/** The layout plus where the camera is this frame. */
export type View = Layout & {
  /** Distance walked. */
  camera: number;
  /** Distance along the walk at the left edge of the screen. */
  left: number;
  /** How far the camera has dug below ground. */
  dig: number;
};

/** While underground, the surface sits this far down the screen. */
export const BURIED_SURFACE = 0.1;

/** Room that words need at the top of a phone screen, in CSS pixels. */
const COMPACT_COPY_HEIGHT = 365;

export function measureLayout(viewWidth: number, visible: number, full: number): Layout {
  const compact = viewWidth < 700;
  const scale = compact ? 3 : clamp(Math.round(viewWidth / 330), 3, 8);
  const width = Math.ceil(viewWidth / scale);
  const visibleHeight = visible / scale;
  const groundY = Math.round(visibleHeight * (compact ? 0.84 : 0.82));
  const roomBelowCopy = compact ? groundY - COMPACT_COPY_HEIGHT / scale : visibleHeight;
  const plantSize = Math.min(visibleHeight * 0.62, width * (compact ? 0.86 : 0.5), roomBelowCopy * 1.2);
  return {
    scale,
    width,
    height: Math.ceil(full / scale),
    visibleHeight,
    compact,
    groundY,
    spacing: Math.round(Math.max(width * 1.15, 620 / scale)),
    anchorX: Math.round(width * (compact ? 0.54 : 0.72)),
    plantSize: Math.max(plantSize, 40),
  };
}
