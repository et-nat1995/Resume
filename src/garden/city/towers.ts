type Roof = "flat" | "crown" | "notch" | "step" | "slant" | "dome" | "disc" | "mast";
type Windows = "ribs" | "bands" | "grid";

export type Tower = {
  /** Left edge, measured from the middle of downtown. */
  x: number;
  width: number;
  height: number;
  roof: Roof;
  windows: Windows;
  /** How solid the tower looks against the sky. Farther towers are fainter. */
  solidity: number;
};

const FAR = 0.42;
const NEAR = 0.62;

/**
 * Downtown Phoenix, back row first. One unit is about 9 feet, so the heights follow
 * the real towers. The spacing is loose, to give each landmark room to be seen.
 */
export const TOWERS: Record<string, Tower> = {
  adeline: { x: -84, width: 13, height: 28, roof: "flat", windows: "grid", solidity: FAR },
  bankOfAmerica: { x: -52, width: 12, height: 38, roof: "notch", windows: "bands", solidity: FAR },
  allianceBank: { x: 1, width: 13, height: 42, roof: "slant", windows: "bands", solidity: FAR },
  westWashington: { x: 45, width: 14, height: 40, roof: "flat", windows: "ribs", solidity: FAR },
  cityHall: { x: 80, width: 14, height: 39, roof: "step", windows: "grid", solidity: FAR },

  eastEdge: { x: -99, width: 12, height: 22, roof: "flat", windows: "bands", solidity: NEAR },
  sheraton: { x: -72, width: 17, height: 39, roof: "notch", windows: "grid", solidity: NEAR },
  hyattRegency: { x: -36, width: 13, height: 34, roof: "disc", windows: "ribs", solidity: NEAR },
  chaseTower: { x: -15, width: 16, height: 53, roof: "crown", windows: "ribs", solidity: 0.72 },
  renaissanceSquare: { x: 16, width: 13, height: 40, roof: "notch", windows: "bands", solidity: NEAR },
  usBankCenter: { x: 32, width: 16, height: 45, roof: "flat", windows: "ribs", solidity: NEAR },
  monroe44: { x: 60, width: 10, height: 42, roof: "slant", windows: "grid", solidity: 0.7 },
  westwardHo: { x: 72, width: 12, height: 24, roof: "mast", windows: "grid", solidity: NEAR },
  bmoTower: { x: 96, width: 13, height: 33, roof: "dome", windows: "bands", solidity: NEAR },
};

/** How far below the roofline a column of the tower starts, which gives each roof its shape. */
export function roofDrop(roof: Roof, column: number, width: number, scale: number) {
  const fromEdge = Math.min(column, width - 1 - column);
  const fromMiddle = Math.abs(column - (width - 1) / 2);
  switch (roof) {
    case "crown":
      return fromEdge < 1 ? Math.round(5 * scale) : 0;
    case "notch":
      return fromEdge < 2 ? Math.round(4 * scale) : 0;
    case "step":
      return Math.round((fromEdge < 2 ? 10 : fromEdge < 4 ? 4 : 0) * scale);
    case "slant":
      return Math.round((column / width) * 7 * scale);
    case "dome":
      return Math.round((1 - Math.sqrt(1 - (fromMiddle / (width / 2)) ** 2)) * width * 0.5);
    case "mast":
      return Math.round(fromEdge < 2 ? 6 * scale : fromMiddle * 0.6);
    default:
      return 0;
  }
}

/** Whether a pixel of the tower is glass. Rows count down from the top of the tower. */
export function isGlass(windows: Windows, column: number, row: number) {
  if (windows === "ribs") return column % 2 === 1 && row % 5 !== 0;
  if (windows === "bands") return column % 4 !== 0 && row % 3 !== 0;
  return column % 3 !== 0 && row % 3 === 1;
}
