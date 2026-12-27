import { describe, expect, it } from "vitest";
import { copyOpacity, follow, growthAt, positionFromScroll } from "./timeline";

const sections = [
  { top: 0, height: 1000 },
  { top: 1000, height: 1000 },
  { top: 2000, height: 500 },
];

describe("positionFromScroll", () => {
  it("lands exactly on a chapter at its top edge", () => {
    expect(positionFromScroll(0, sections)).toBe(0);
    expect(positionFromScroll(1000, sections)).toBe(1);
    expect(positionFromScroll(2000, sections)).toBe(2);
  });

  it("moves evenly between chapters", () => {
    expect(positionFromScroll(500, sections)).toBe(0.5);
  });
});

describe("follow", () => {
  it("rests on each value, then reaches the next one", () => {
    const places = [0, 1, 2];
    expect(follow(places, 1.3)).toBe(1);
    expect(follow(places, 1.7)).toBeGreaterThan(1);
    expect(follow(places, 2)).toBe(2);
  });
});

describe("growthAt", () => {
  it("starts bare and finishes while the visitor reads", () => {
    expect(growthAt(2, 1.5, 4)).toBe(0);
    expect(growthAt(2, 2.3, 4)).toBe(1);
  });

  it("finishes the last plant by the end of the page", () => {
    expect(growthAt(4, 4, 4)).toBe(1);
  });
});

describe("copyOpacity", () => {
  it("never shows two chapters at once", () => {
    for (let position = 0; position <= 4; position += 0.01) {
      const visible = [0, 1, 2, 3, 4].filter((chapter) => copyOpacity(chapter, position) > 0.02);
      expect(visible.length).toBeLessThanOrEqual(1);
    }
  });
});
