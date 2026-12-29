# et-nat.com

The personal site of Tamir Natanov. Scrolling walks through a pixel art desert garden from dawn to night, and each part of the story grows its own plant.

## Run it

```sh
npm install
npm run dev
```

`npm test`, `npm run lint`, `npm run typecheck` and `npm run build` check the project. Vercel runs the tests before each build, so a failing test stops the deploy.

## Change the words

All copy lives in `src/content`:

- `profile.ts`: name, job title, headline, email, profile links, site address and the date the words last changed
- `chapters.ts`: the chapters, in the order visitors meet them, and the skills
- `roles.ts`: the details behind each "See what I delivered" button, also shown on `/resume`
- `crowded-garden.ts`: how many cacti a visitor can plant, and the message that follows

## How it is organized

```
src/
  app/          Next.js routes, metadata, sitemap and robots
  content/      every word on the site, with its types
  components/
    atoms/      Heading, PixelButton, PixelDialog, PixelLogo, Stat
    molecules/  ContactLinks, StatList, SkillRoots, RolePanel, RoleStory
    organisms/  SiteHeader, ChapterSection, GardenStage, CrowdedGarden
    templates/  GardenStory and ResumePage, one for each page
  garden/       the pixel art engine, with no React in it
  lib/          structured data for search engines
```

The page is prerendered as HTML at build time, so search engines and visitors get every word before any script runs. Only `GardenStage`, `RolePanel` and the visitor counter run in the browser.

## Visitor numbers

`<Analytics />` in `src/app/layout.tsx` sends page views to Vercel Web Analytics. It counts visits only on the deployed site, and only once Web Analytics is turned on for the project in Vercel.

## How the garden works

1. `engine.ts` listens to scrolling and draws a frame only when something moves.
2. `timeline.ts` turns the scroll position into walking, growth and time of day.
3. `scene.ts` draws the sky, city, land, plants and Tamir, back to front.
4. `painter.ts` writes each pixel into a small image that the browser scales up without smoothing.

`stops.ts` pairs each chapter with a plant. To add a chapter, add it to `chapters.ts`, `stops.ts` and the times of day in `palette.ts`, in the same place in each. `city/city.ts` also needs to know how many lights are on, and both sun paths in `sky.ts` need to know where the sun is.

`city/towers.ts` lists the downtown Phoenix towers. Change a height, a roof or a window pattern there.

Visitors who ask for reduced motion get fully grown plants and no walking.
