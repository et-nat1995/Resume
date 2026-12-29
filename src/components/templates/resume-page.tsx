import { Heading } from "@/components/atoms/heading";
import { PixelButton } from "@/components/atoms/pixel-button";
import { RoleStory } from "@/components/molecules/role-story";
import { chapters } from "@/content/chapters";
import { fullName, profile } from "@/content/profile";
import { amexRole, gymnasticBodiesRole } from "@/content/roles";
import styles from "./resume-page.module.css";

/** The whole career on one plain page, for reading, printing and search engines. */
export function ResumePage() {
  return (
    <main className={styles.paper}>
      <Heading level={1}>{fullName}</Heading>
      <p className={styles.headline}>
        {profile.headline}, {profile.city}, {profile.region}
      </p>
      <p className={styles.links}>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedin} rel="me">
          LinkedIn
        </a>
        <a href={profile.github} rel="me">
          GitHub
        </a>
        <a href={profile.siteUrl}>www.et-nat.com</a>
      </p>
      <p>
        Frontend engineer with 7+ years of building web and mobile apps. I lead React development for American Express
        Membership Rewards, used by more than 2 million people every month in more than 10 markets, and mentor four
        engineers.
      </p>

      {[amexRole, gymnasticBodiesRole].map((role) => (
        <section key={role.company}>
          <Heading level={2} size="panel">
            {role.company}
          </Heading>
          <RoleStory role={role} />
        </section>
      ))}

      <Heading level={2} size="panel">
        Skills
      </Heading>
      <p>{chapters.flatMap(({ skills = [] }) => skills).join(", ")}. TypeScript in personal projects.</p>

      <Heading level={2} size="panel">
        Education
      </Heading>
      <p>
        {profile.certificate}, {profile.school}, 2018
        <br />
        Computer Science coursework, 40 credit hours, Holon Institute of Technology
      </p>

      <PixelButton href="/" className={styles.back}>
        Walk through my garden
      </PixelButton>
    </main>
  );
}
