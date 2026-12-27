import styles from "./skill-roots.module.css";

/** Skill names that sit at the tips of the roots. The garden engine places them. */
export function SkillRoots({ skills }: { skills: string[] }) {
  return (
    <ul className={styles.roots}>
      {skills.map((skill) => (
        <li key={skill} className={styles.tag} data-skill>
          {skill}
        </li>
      ))}
    </ul>
  );
}
