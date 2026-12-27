import { nightBloomer } from "./plants/night-bloomer";
import { pricklyPear } from "./plants/prickly-pear";
import { grandSaguaro, saguaro, youngSaguaro } from "./plants/saguaro";
import { seedling } from "./plants/seedling";
import { agave, barrelCactus } from "./plants/small-plants";
import type { Plant } from "./plants/types";

type Stop = {
  /** Distance along the walk. Two stops can share a place. */
  place: number;
  plant?: Plant;
  /** Plant height, as a share of the layout's plant size. */
  height: number;
  /** The camera digs below the plant to show its roots. */
  underground?: boolean;
};

/** One stop for each chapter, in order. */
export const STOPS: Stop[] = [
  { place: 0, plant: saguaro, height: 0.64 },
  { place: 1, plant: seedling, height: 0.74 },
  { place: 2, plant: pricklyPear, height: 0.78 },
  { place: 3, plant: grandSaguaro, height: 0.78 },
  { place: 3, height: 0, underground: true },
  { place: 4, plant: nightBloomer, height: 0.86 },
];

export const LAST_STOP = STOPS.length - 1;
export const ROOTS_STOP = STOPS.findIndex((stop) => stop.underground);
export const PLACES = STOPS.map((stop) => stop.place);
export const DEPTHS = STOPS.map((stop) => (stop.underground ? 1 : 0));

/** What a visitor can plant. */
export const VISITOR_PLANTS: Plant[] = [
  barrelCactus,
  agave,
  youngSaguaro,
  (painter, spot) => pricklyPear(painter, { ...spot, height: spot.height * 1.15 }),
];
