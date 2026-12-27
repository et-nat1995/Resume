import { ChapterSection } from "@/components/organisms/chapter-section";
import { GardenStage } from "@/components/organisms/garden-stage";
import { SiteHeader } from "@/components/organisms/site-header";
import type { Chapter } from "@/content/types";

export function GardenStory({ chapters }: { chapters: Chapter[] }) {
  return (
    <>
      <SiteHeader />
      <main>
        {chapters.map((chapter, i) => (
          <ChapterSection key={chapter.id} chapter={chapter} isOpening={i === 0} />
        ))}
      </main>
      <GardenStage />
    </>
  );
}
