import { describe, expect, it } from "vitest";
import { chapters } from "@/content/chapters";
import { cityLights } from "./city/city";
import { TIMES } from "./palette";
import { COMPACT_SUN_PATH, SUN_PATH } from "./sky";
import { LAST_STOP, ROOTS_STOP, STOPS } from "./stops";

describe("garden stops", () => {
  it("has one stop and one time of day for each chapter", () => {
    expect(STOPS).toHaveLength(chapters.length);
    expect(TIMES).toEqual(chapters.map((chapter) => chapter.timeOfDay));
  });

  it("gives the sun a place in every chapter", () => {
    expect(SUN_PATH).toHaveLength(chapters.length);
    expect(COMPACT_SUN_PATH).toHaveLength(chapters.length);
  });

  it("lights the city for every chapter, and fully by the last", () => {
    for (let step = 0; step < LAST_STOP; step++) expect(cityLights(step, 0.5)).toBeGreaterThanOrEqual(0);
    expect(cityLights(LAST_STOP - 1, 1)).toBe(1);
  });

  it("digs underground at the skills chapter", () => {
    expect(chapters[ROOTS_STOP].skills?.length).toBeGreaterThan(0);
  });
});
