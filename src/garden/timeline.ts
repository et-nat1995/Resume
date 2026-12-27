import { clamp, mix, smoothstep } from "./math";

/** Share of each step spent standing still, so there is time to read. */
const HOLD = 0.42;

export type Section = { top: number; height: number };

/** Turns scroll distance into a position: 0 is the first chapter, 1 the second. */
export function positionFromScroll(scrollY: number, sections: Section[]) {
  const last = sections.length - 1;
  if (scrollY >= sections[last].top - 2) return last;
  let position = 0;
  sections.slice(0, last).forEach(({ top, height }, i) => {
    if (scrollY >= top) position = i + clamp((scrollY - top) / height);
  });
  return position;
}

const stepOf = (position: number, last: number) => Math.min(Math.floor(position), last - 1);

/**
 * Follows a list with one value per chapter, such as each chapter's place.
 * It rests on each value while the visitor reads, then eases to the next.
 */
export function follow(values: number[], position: number, from = HOLD, to = 1) {
  const step = stepOf(position, values.length - 1);
  return mix(values[step], values[step + 1], smoothstep(from, to, position - step));
}

export const isWalking = (position: number, last: number) =>
  position - stepOf(position, last) > HOLD * 0.9;

/** How grown a chapter's plant is, from 0 to 1. The last must finish on arrival. */
export function growthAt(chapter: number, position: number, last: number) {
  return chapter === last
    ? smoothstep(last - 0.5, last, position)
    : smoothstep(chapter - 0.42, chapter + 0.3, position);
}

/** Which palette pair to blend, and by how much. */
export function daylight(position: number, last: number) {
  const step = stepOf(position, last);
  const progress = position - step;
  return { step, progress, blend: smoothstep(0.45, 0.8, progress) };
}

/** How visible a chapter's words are. */
export function copyOpacity(chapter: number, position: number) {
  const distance = position - chapter;
  return distance >= 0 ? 1 - smoothstep(0.38, 0.58, distance) : smoothstep(-0.2, -0.03, distance);
}
