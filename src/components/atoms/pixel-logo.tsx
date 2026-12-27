/** Each logo is drawn by hand on a 14 by 14 grid. A # is a filled pixel. */
const LOGOS = {
  linkedin: [
    ".############.",
    "##############",
    "##..##########",
    "##..##########",
    "##############",
    "##..##.....###",
    "##..##......##",
    "##..##..##..##",
    "##..##..##..##",
    "##..##..##..##",
    "##..##..##..##",
    "##..##..##..##",
    "##############",
    ".############.",
  ],
  github: [
    "....######....",
    "..##########..",
    ".############.",
    ".##.######.##.",
    "###..####..###",
    "###........###",
    "##..........##",
    "##..........##",
    "##..........##",
    "###........###",
    "##.###....####",
    ".##.##....###.",
    "..##......##..",
    "....#....#....",
  ],
};

export type LogoName = keyof typeof LOGOS;

/** One path for the whole logo: a square for each filled pixel. */
const outline = (rows: string[]) =>
  rows.flatMap((row, y) => [...row].map((pixel, x) => (pixel === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("");

/** A brand logo in pixel art, in the color of the text around it. Whatever holds it must name it. */
export function PixelLogo({ name }: { name: LogoName }) {
  return (
    <svg viewBox="0 0 14 14" width="28" height="28" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d={outline(LOGOS[name])} />
    </svg>
  );
}
