import { describe, expect, it } from "vitest";
import { chapters } from "@/content/chapters";
import { TIMES } from "./palette";
import { ROOTS_STOP, STOPS } from "./stops";

describe("garden stops", () => {
  it("has one stop and one time of day for each chapter", () => {
    expect(STOPS).toHaveLength(chapters.length);
    expect(TIMES).toEqual(chapters.map((chapter) => chapter.timeOfDay));
  });

  it("digs underground at the skills chapter", () => {
    expect(chapters[ROOTS_STOP].skills?.length).toBeGreaterThan(0);
  });
});
