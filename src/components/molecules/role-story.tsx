import type { Role } from "@/content/types";
import styles from "./role-story.module.css";

/** The full story of a job. It sits under a second-level heading that names the company. */
export function RoleStory({ role }: { role: Role }) {
  return (
    <>
      <p className={styles.position}>
        {role.title}, {role.period}
      </p>
      <ul className={styles.achievements}>
        {role.achievements.map(({ headline, detail }) => (
          <li key={headline}>
            <h3>{headline}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
