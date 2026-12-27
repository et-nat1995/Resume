import { describe, expect, it } from "vitest";
import { roofDrop, TOWERS } from "./towers";

describe("downtown towers", () => {
  it("keeps Chase Tower the tallest", () => {
    const { chaseTower, ...others } = TOWERS;
    for (const { height } of Object.values(others)) expect(height).toBeLessThan(chaseTower.height);
  });

  it("gives every roof a shape that stays inside its tower, at any size", () => {
    for (const { roof, width, height } of Object.values(TOWERS)) {
      for (const scale of [0.7, 0.86, 1, 1.35]) {
        const columns = Math.round(width * scale);
        for (let column = 0; column < columns; column++) {
          const drop = roofDrop(roof, column, columns, scale);
          expect(drop).toBeGreaterThanOrEqual(0);
          expect(drop).toBeLessThan(height * scale);
        }
      }
    }
  });
});
