import { Stat } from "@/components/atoms/stat";
import type { Stat as StatContent } from "@/content/types";
import styles from "./stat-list.module.css";

export function StatList({ stats }: { stats: StatContent[] }) {
  return (
    <ul className={styles.list}>
      {stats.map((stat) => (
        <Stat key={stat.label} {...stat} />
      ))}
    </ul>
  );
}
