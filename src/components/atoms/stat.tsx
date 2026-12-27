import type { Stat as StatContent } from "@/content/types";
import styles from "./stat.module.css";

export function Stat({ value, label }: StatContent) {
  return (
    <li className={styles.stat}>
      <strong className={styles.value}>{value}</strong> {label}
    </li>
  );
}
