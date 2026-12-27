import { GardenStory } from "@/components/templates/garden-story";
import { chapters } from "@/content/chapters";
import { personJsonLd } from "@/lib/structured-data";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <GardenStory chapters={chapters} />
    </>
  );
}
