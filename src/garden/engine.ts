import { PLANT_LIMIT } from "@/content/crowded-garden";
import { measureLayout, type Layout } from "./layout";
import { clamp, mix } from "./math";
import { TIMES } from "./palette";
import { Painter } from "./painter";
import { rootGrowth, rootTips } from "./plants/roots";
import { drawScene, viewAt, type VisitorPlant } from "./scene";
import { LAST_STOP, ROOTS_STOP, VISITOR_PLANTS } from "./stops";
import { copyOpacity, daylight, growthAt, isWalking, positionFromScroll } from "./timeline";

const SPROUT_MS = 900;

type Sprout = Omit<VisitorPlant, "growth"> & { plantedAt: number };

/** Pops up quickly, overshoots a little, then settles. */
const spring = (t: number) => (t >= 1 ? 1 : Math.max(0, 1 - 2 ** (-9 * t) * Math.cos(t * 9)));

/** Connects the page to the scene: scroll in, pixels out. It only draws when something moves. */
export class GardenEngine {
  private readonly context: CanvasRenderingContext2D;
  private readonly stillness = matchMedia("(prefers-reduced-motion: reduce)");
  private readonly listeners = new AbortController();
  private layout!: Layout;
  private image!: ImageData;
  private painter!: Painter;
  private position = 0;
  private target = 0;
  private sunrise = 0;
  private facingLeft = false;
  private sprouts: Sprout[] = [];
  private frame = 0;
  private lastFrameAt = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly chapters: HTMLElement[],
    private readonly skillTags: HTMLElement[],
    /** Called when a visitor tries to plant in a full garden. */
    private readonly onCrowded: () => void,
  ) {
    this.context = canvas.getContext("2d")!;
    const { signal } = this.listeners;
    addEventListener("scroll", this.follow, { passive: true, signal });
    addEventListener("resize", this.resize, { signal });
    document.addEventListener("click", this.plantAtClick, { signal });
    this.resize();
    this.position = this.target;
  }

  destroy() {
    this.listeners.abort();
    cancelAnimationFrame(this.frame);
  }

  plantAnywhere() {
    const { width, groundY, visibleHeight } = this.layout;
    this.plant(width * (0.08 + Math.random() * 0.84), groundY + (visibleHeight - groundY) * Math.random() * 0.6);
  }

  clearPlants() {
    this.sprouts = [];
    this.requestFrame();
  }

  private plant(x: number, y: number) {
    if (this.sprouts.length >= PLANT_LIMIT) return this.onCrowded();
    const { groundY, visibleHeight, spacing } = this.layout;
    this.sprouts.push({
      place: (x + viewAt(this.position, this.layout).left) / spacing,
      depth: clamp((y - groundY) / (visibleHeight - groundY), 0.05, 0.75),
      plant: VISITOR_PLANTS[Math.floor(Math.random() * VISITOR_PLANTS.length)],
      plantedAt: performance.now(),
    });
    this.requestFrame();
  }

  private readonly plantAtClick = (event: MouseEvent) => {
    if ((event.target as Element).closest("a, button, dialog")) return;
    const { scale, groundY, dig } = viewAt(this.position, this.layout);
    if (dig === 0 && event.clientY / scale > groundY - 6) this.plant(event.clientX / scale, event.clientY / scale);
  };

  private readonly resize = () => {
    // Measure boxes that ignore phone toolbars, so the garden never jumps as they come and go.
    const alwaysVisible = this.chapters[0].firstElementChild as HTMLElement;
    const backdrop = this.canvas.parentElement!;
    this.layout = measureLayout(innerWidth, alwaysVisible.offsetHeight, backdrop.offsetHeight);
    const { width, height, scale } = this.layout;
    Object.assign(this.canvas, { width, height });
    Object.assign(this.canvas.style, { width: `${width * scale}px`, height: `${height * scale}px` });
    this.image = this.context.createImageData(width, height);
    this.painter = new Painter(new Uint32Array(this.image.data.buffer), width, height);
    this.placeSkillTags();
    this.follow();
  };

  private placeSkillTags() {
    const { scale } = this.layout;
    rootTips(this.skillTags.length, this.layout).forEach(({ x, y }, i) => {
      this.skillTags[i].style.setProperty("--root-x", `${x * scale}px`);
      this.skillTags[i].style.setProperty("--root-y", `${y * scale}px`);
    });
  }

  private readonly follow = () => {
    const sections = this.chapters.map((chapter) => ({ top: chapter.offsetTop, height: chapter.offsetHeight }));
    this.target = positionFromScroll(scrollY, sections);
    this.requestFrame();
  };

  private requestFrame() {
    this.frame ||= requestAnimationFrame(this.render);
  }

  private readonly render = (now: number) => {
    this.frame = 0;
    const elapsed = Math.min(50, now - this.lastFrameAt);
    this.lastFrameAt = now;
    const still = this.stillness.matches;
    this.step(elapsed, still);
    this.draw(now, still);

    const sprouting = this.sprouts.some(({ plantedAt }) => now - plantedAt < SPROUT_MS + 50);
    if (this.sunrise < 1 || sprouting || (!still && this.position !== this.target)) this.requestFrame();
  };

  private step(elapsed: number, still: boolean) {
    const target = still ? Math.round(this.target) : this.target;
    if (Math.abs(target - this.position) > 0.002) this.facingLeft = target < this.position;
    const arrived = still || Math.abs(target - this.position) < 0.0005;
    this.position = arrived ? target : mix(this.position, target, 1 - Math.exp(-elapsed / 90));
    this.sunrise = still ? 1 : clamp(this.sunrise + ((1 - this.sunrise) * elapsed) / 420 + 0.002);
  }

  private draw(now: number, still: boolean) {
    const moving = Math.abs(this.target - this.position) > 0.002;
    drawScene(this.painter, this.layout, {
      position: this.position,
      sunrise: this.sunrise,
      allGrown: still,
      walking: !still && moving && isWalking(this.position, LAST_STOP),
      facingLeft: this.facingLeft,
      skillCount: this.skillTags.length,
      visitorPlants: this.sprouts.map((sprout) => ({
        ...sprout,
        growth: still ? 1 : spring((now - sprout.plantedAt) / SPROUT_MS),
      })),
    });
    this.context.putImageData(this.image, 0, 0);
    this.updatePage(still);
  }

  /** Fades each chapter's words and keeps the header readable against the sky. */
  private updatePage(still: boolean) {
    const { step, blend } = daylight(this.position, LAST_STOP);
    // Going underground, the bright sky stays behind the header until the very end.
    const switchAt = step + 1 === ROOTS_STOP ? 0.98 : 0.5;
    document.documentElement.dataset.time = TIMES[blend > switchAt ? step + 1 : step];
    this.chapters.forEach((chapter, i) => {
      const opacity = copyOpacity(i, this.position);
      chapter.style.setProperty("--copy-opacity", opacity.toFixed(3));
      chapter.toggleAttribute("data-hidden", opacity < 0.02);
    });
    const growth = still ? 1 : growthAt(ROOTS_STOP, this.position, LAST_STOP);
    this.skillTags.forEach((tag, i) => {
      tag.toggleAttribute("data-grown", rootGrowth(i, this.skillTags.length, growth) > 0.9);
    });
  }
}
