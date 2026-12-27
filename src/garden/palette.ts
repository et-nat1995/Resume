import type { TimeOfDay } from "@/content/types";
import { mix } from "./math";

const COLOR_NAMES = [
  "sky", "haloOuter", "haloMiddle", "haloInner", "sun",
  "mesa", "hills", "dunes", "ground", "soil",
  "leaf", "leafDark", "leafLight", "outline",
  "bloom", "bloomDark",
] as const;

type ColorName = (typeof COLOR_NAMES)[number];

/** Colors packed as 32-bit numbers, ready to write into image data. */
export type Palette = Record<ColorName, number>;

type RGB = [number, number, number];

const parse = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
const pack = ([r, g, b]: RGB) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
export const color = (hex: string) => pack(parse(hex));

/** One row per time of day, in the order of COLOR_NAMES. */
const HEX: Record<TimeOfDay, string> = {
  dawn: "#f6a9b8 #f9b9bd #fccac3 #ffdccb #fff3d6 #d46a8c #96406f #5b2a5c #321a42 #4a2a5a #2d8570 #1d5a5b #62b48e #1a2344 #ffe08a #e8995c",
  morning: "#8fd3e0 #a3dce4 #b9e5e8 #d2eeec #fff6c9 #e8a07c #cb6a43 #96402f #5f2622 #7d3a2c #3b9a5b #24704a #8ed06f #153a34 #ff7d9b #c93f68",
  noon: "#ffcf3d #ffd75c #ffe07d #ffeaa3 #ffffff #f3913f #da5a30 #a43530 #64202c #823040 #2f9560 #1c6748 #86cc68 #153a30 #ff5a8e #c22863",
  sunset: "#ff7350 #ff8659 #ff9b62 #ffb36c #ffe27a #c23a55 #842553 #4e1b48 #2d1235 #451d4c #2b7f62 #17544b #6bb87a #141d38 #fff4dc #e8a37c",
  underground: "#ff7350 #ff8659 #ff9b62 #ffb36c #ffe27a #c23a55 #842553 #4e1b48 #2d1235 #4a2050 #2b7f62 #17544b #6bb87a #141d38 #fff4dc #e8a37c",
  night: "#10204f #14285d #1a326c #223e7d #f4eed2 #274784 #1c376e #142a58 #0b1a3c #182c5c #2f7f7e #1b5560 #74c3a4 #081330 #fff8e6 #e7a9bd",
};

export const TIMES: TimeOfDay[] = ["dawn", "morning", "noon", "sunset", "underground", "night"];
const COLORS = TIMES.map((time) => HEX[time].split(" ").map(parse));

/** A packed color partway between two others. */
export function blendColors(from: number, to: number, amount: number) {
  const channel = (shift: number) => Math.round(mix((from >> shift) & 255, (to >> shift) & 255, amount));
  return pack([channel(0), channel(8), channel(16)]);
}

/** The palette partway between one time of day and the next. */
export function blendPalette(timeIndex: number, amount: number): Palette {
  const from = COLORS[timeIndex];
  const to = COLORS[Math.min(timeIndex + 1, COLORS.length - 1)];
  const blended = COLOR_NAMES.map((name, i) => [
    name,
    pack(from[i].map((channel, c) => Math.round(mix(channel, to[i][c], amount))) as RGB),
  ]);
  return Object.fromEntries(blended) as Palette;
}

export const POLLEN = color("#ffc23d");
export const CRATER = color("#d3cdb8");
export const CITY_LIGHT = color("#ffd98a");
export const BEACON = color("#ff4a4a");
