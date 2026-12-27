import { cityLights, drawCity } from "./city/city";
import { drawGround, drawHorizon, drawUndergrowth, groundAt } from "./land";
import { BURIED_SURFACE, type Layout, type View } from "./layout";
import { blendPalette } from "./palette";
import type { Painter } from "./painter";
import { drawRoots, rootTips } from "./plants/roots";
import type { Plant } from "./plants/types";
import { drawCraters, drawSky, drawStars, sunAt } from "./sky";
import { DEPTHS, LAST_STOP, PLACES, ROOTS_STOP, STOPS } from "./stops";
import { daylight, follow, growthAt } from "./timeline";
import { drawWalker, type Pose } from "./walker";

export type VisitorPlant = {
  /** Place on the walk, so it survives a window resize. */
  place: number;
  /** Closeness to the visitor, from 0 to 1. */
  depth: number;
  plant: Plant;
  growth: number;
};

export type SceneState = {
  position: number;
  /** 0 to 1 as the sun first rises and the opening plants grow. */
  sunrise: number;
  allGrown: boolean;
  walking: boolean;
  facingLeft: boolean;
  skillCount: number;
  visitorPlants: VisitorPlant[];
};

export function viewAt(position: number, layout: Layout): View {
  const camera = follow(PLACES, position) * layout.spacing;
  // Climb out of the ground before walking on, so the two moves never blur.
  const climbing = position > ROOTS_STOP;
  const depth = climbing ? follow(DEPTHS, position, 0.42, 0.8) : follow(DEPTHS, position);
  return {
    ...layout,
    camera,
    left: Math.round(camera) - layout.anchorX,
    dig: depth * (layout.groundY - layout.visibleHeight * BURIED_SURFACE),
  };
}

export function drawScene(painter: Painter, layout: Layout, state: SceneState) {
  const { position, sunrise } = state;
  const { step, progress, blend } = daylight(position, LAST_STOP);
  const night = step === LAST_STOP - 1 ? blend : 0;
  const view = viewAt(position, layout);

  painter.palette = blendPalette(step, blend);
  const sun = sunAt(step, progress, sunrise, view);
  drawSky(painter, sun);
  if (night > 0.4) {
    drawCraters(painter, sun);
    drawStars(painter, sun, night, layout);
  }
  drawCity(painter, view, cityLights(step, blend), sun.x);
  drawHorizon(painter, view);
  drawGround(painter, view);
  if (view.dig > 0) drawSkillRoots(painter, view, state);
  drawUndergrowth(painter, sunrise, LAST_STOP, view);
  drawStopPlants(painter, view, state);
  drawVisitorPlants(painter, view, state.visitorPlants);
  drawTraveler(painter, view, state);
}

function drawSkillRoots(painter: Painter, view: View, { position, allGrown, skillCount }: SceneState) {
  const trunkX = PLACES[ROOTS_STOP] * view.spacing;
  const buried = view.groundY - view.visibleHeight * BURIED_SURFACE;
  const shift = { x: trunkX - view.left - view.anchorX, y: buried - view.dig };
  const tips = rootTips(skillCount, view).map(({ x, y }) => ({ x: x + shift.x, y: y + shift.y }));
  const trunk = { x: trunkX - view.left, y: groundAt(trunkX, view) + 2 };
  drawRoots(painter, tips, trunk, allGrown ? 1 : growthAt(ROOTS_STOP, position, LAST_STOP), view.plantSize * 0.03);
}

function drawStopPlants(painter: Painter, view: View, { position, sunrise, allGrown }: SceneState) {
  STOPS.forEach(({ place, plant, height }, stop) => {
    const worldX = place * view.spacing;
    const x = worldX - view.left;
    if (!plant || x < -view.plantSize || x > view.width + view.plantSize) return;
    const growth = stop === 0 ? sunrise * 0.95 : allGrown ? 1 : growthAt(stop, position, LAST_STOP);
    plant(painter, { x, y: groundAt(worldX, view) + 3, height: view.plantSize * height, growth });
  });
}

function drawVisitorPlants(painter: Painter, view: View, plants: VisitorPlant[]) {
  for (const { place, depth, plant, growth } of plants.toSorted((a, b) => a.depth - b.depth)) {
    const worldX = Math.round(place * view.spacing);
    const y = Math.round(groundAt(worldX, view) + 2 + depth * (view.visibleHeight - view.groundY));
    plant(painter, { x: worldX - view.left, y, height: view.plantSize * (0.2 + depth * 0.12), growth });
  }
}

function drawTraveler(painter: Painter, view: View, { walking, facingLeft }: SceneState) {
  const pose: Pose = !walking ? "stand" : Math.floor(view.camera / 7) % 2 ? "pass" : "stride";
  const x = Math.round(view.width * (view.compact ? 0.14 : 0.5));
  const y = Math.round(view.groundY + (view.visibleHeight - view.groundY) * 0.4 - view.dig);
  const scale = view.visibleHeight > 150 && view.width > 200 ? 2 : 1;
  drawWalker(painter, x, y, scale, pose, facingLeft);
}
