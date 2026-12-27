import type { View } from "../layout";
import { clamp, dither, mix, seeded } from "../math";
import type { Painter } from "../painter";
import { BEACON, blendColors, CITY_LIGHT } from "../palette";
import { isGlass, roofDrop, TOWERS, type Tower } from "./towers";

/** Share of the lights that are on at each chapter: a few before sunrise, most at night. */
const LIGHTS = [0.35, 0, 0, 0.55, 0.55, 1];
/** Signs and rooftop lights switch on once the city is at least this lit. */
const EVENING = 0.5;

/** In CSS pixels. Below this height the words reach down to the rooftops, so the city starts to their right. */
const SHORT_WINDOW = 880;

const RADIO_TOWERS = [
  { x: 118, height: 9 },
  { x: 124, height: 14 },
  { x: 128, height: 11 },
  { x: 135, height: 15 },
  { x: 141, height: 8 },
];

/** Where downtown stands on screen this frame, in art pixels. */
type Site = { middle: number; base: number; scale: number; lights: number; sunX: number };

export const cityLights = (step: number, blend: number) => mix(LIGHTS[step], LIGHTS[step + 1], blend);

/** Keeps the city clear of the words, and Chase Tower clear of the chapter's plant where there is room. */
function middleOfDowntown({ width, visibleHeight, scale, compact, camera }: View) {
  if (compact) return Math.round(width * 0.9 - camera * 0.04);
  const wordsReachCity = visibleHeight * scale < SHORT_WINDOW;
  return Math.round(wordsReachCity ? width * 0.86 - camera * 0.055 : width * 0.585 - camera * 0.025);
}

/** Draws downtown Phoenix. It stands behind the mesas, so they hide its streets. */
export function drawCity(painter: Painter, view: View, lights: number, sunX: number) {
  const { visibleHeight, compact, dig } = view;
  const site: Site = {
    middle: middleOfDowntown(view),
    base: Math.round(visibleHeight * 0.735 - dig),
    scale: compact ? 0.86 : clamp(visibleHeight / 225, 0.7, 1.35),
    lights,
    sunX,
  };
  if (site.base < 0) return;
  drawSouthMountain(painter, site);
  Object.values(TOWERS).forEach((tower, i) => drawTower(painter, site, tower, i));
}

function drawSouthMountain(painter: Painter, { middle, base, scale, lights }: Site) {
  const { haloMiddle, mesa } = painter.palette;
  const rock = blendColors(haloMiddle, mesa, 0.24);
  const steel = blendColors(haloMiddle, mesa, 0.6);
  const ridge = (screenX: number) => {
    const x = (screenX - middle) / scale;
    const slope = Math.exp(-(((x - 40) / 120) ** 2)) * 27;
    return Math.round(base - (slope + Math.sin(x / 13) * 1.6 + Math.sin(x / 5.3) * 0.8 + 5) * scale);
  };

  for (let x = 0; x < painter.width; x++) {
    for (let y = ridge(x); y < base; y++) painter.put(x, y, rock);
  }
  for (const tower of RADIO_TOWERS) {
    const x = Math.round(middle + tower.x * scale);
    const height = Math.round(tower.height * scale);
    const foot = ridge(x);
    for (let y = 0; y < height; y++) painter.put(x, foot - y, steel);
    painter.put(x, foot - height, BEACON);
    if (lights > EVENING) painter.put(x, foot - Math.round(height / 2), BEACON);
  }
}

function drawTower(painter: Painter, site: Site, tower: Tower, index: number) {
  const { haloMiddle, haloInner, mesa, hills } = painter.palette;
  const { scale, lights } = site;
  const width = Math.round(tower.width * scale);
  const height = Math.round(tower.height * scale);
  const left = Math.round(site.middle + tower.x * scale);
  const top = site.base - height;
  const wall = blendColors(haloMiddle, mesa, tower.solidity);
  const bright = blendColors(wall, haloInner, 0.42);
  const shade = blendColors(wall, hills, 0.34);
  const sunOnRight = site.sunX > left + width / 2;
  const floorHeight = tower.windows === "bands" ? 3 : 2;

  for (let column = 0; column < width; column++) {
    const start = roofDrop(tower.roof, column, width, scale);
    const fromSun = sunOnRight ? width - 1 - column : column;
    const isEdge = column === 0 || column === width - 1;
    for (let row = start; row < height; row++) {
      const isSign = tower.roof === "crown" && row > 0 && row < 4;
      let color = fromSun < 1 ? bright : fromSun > width * 0.68 + dither(column, row) ? shade : wall;
      if (isSign || row === start) {
        const isLit = isSign && lights > EVENING && row === 2 && column > 2 && column < width - 3;
        color = isLit ? CITY_LIGHT : bright;
      } else if (!isEdge && row - start > 2 && isGlass(tower.windows, column, row)) {
        color = blendColors(color, hills, 0.3);
        const room = seeded(index * 311 + column * 17.3 + Math.floor(row / floorHeight) * 5.7);
        const isLit = row % 3 === 1 && room < lights * 0.42;
        if (isLit) color = room < 0.12 ? CITY_LIGHT : blendColors(color, CITY_LIGHT, 0.62);
      }
      painter.put(left + column, top + row, color);
    }
  }

  const middle = left + Math.floor(width / 2);
  if (tower.roof === "crown") for (let y = 1; y < 5; y++) painter.put(middle + 3, top - y, shade);
  if (tower.roof === "disc") drawRooftopRestaurant(painter, middle, top, bright, shade, lights > EVENING);
  if (tower.roof === "mast") drawMast(painter, middle, top, Math.round(25 * scale), shade);
}

/** The round restaurant on top of the Hyatt Regency. */
function drawRooftopRestaurant(painter: Painter, x: number, top: number, bright: number, shade: number, isLit: boolean) {
  for (let dx = -5; dx <= 5; dx++) {
    if (Math.abs(dx) < 5) painter.put(x + dx, top - 4, bright);
    painter.put(x + dx, top - 3, isLit && dx % 2 ? CITY_LIGHT : shade);
    if (Math.abs(dx) < 5) painter.put(x + dx, top - 2, shade);
    if (Math.abs(dx) < 2) painter.put(x + dx, top - 1, shade);
  }
}

/** The Westward Ho's mast, which is about as tall as the hotel under it. */
function drawMast(painter: Painter, x: number, top: number, height: number, steel: number) {
  for (let y = 1; y <= height; y++) {
    painter.put(x, top - y, steel);
    if (y < height * 0.45) painter.put(x + (y % 2 ? 1 : -1), top - y, steel);
  }
  painter.put(x, top - height - 1, BEACON);
}
