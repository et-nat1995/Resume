import { Heading } from "@/components/atoms/heading";
import { PixelButton } from "@/components/atoms/pixel-button";
import { RolePanel } from "@/components/molecules/role-panel";
import { SkillRoots } from "@/components/molecules/skill-roots";
import { StatList } from "@/components/molecules/stat-list";
import { profile } from "@/content/profile";
import type { Chapter } from "@/content/types";
import styles from "./chapter-section.module.css";

type ChapterSectionProps = { chapter: Chapter; isOpening: boolean };

export function ChapterSection({ chapter, isOpening }: ChapterSectionProps) {
  const { id, timeOfDay, title, context, body, stats, role, skills, showEmail } = chapter;
  return (
    <section id={id} className={styles.chapter} data-chapter data-time={timeOfDay}>
      <div className={styles.stage}>
        <div className={styles.copy}>
          <Heading level={isOpening ? 1 : 2} size={isOpening ? "poster" : "chapter"}>
            {isOpening ? <PosterName /> : title}
          </Heading>
          {context && <p className={styles.context}>{context}</p>}
          {body && <p>{body}</p>}
          {stats && <StatList stats={stats} />}
          {role && <RolePanel role={role} />}
          {showEmail && (
            <PixelButton href={`mailto:${profile.email}`} tone={timeOfDay === "night" ? "cream" : "ink"}>
              {profile.email}
            </PixelButton>
          )}
        </div>
        {skills && <SkillRoots skills={skills} />}
      </div>
    </section>
  );
}

function PosterName() {
  return (
    <>
      {profile.firstName} <br />
      {profile.lastName}
    </>
  );
}
