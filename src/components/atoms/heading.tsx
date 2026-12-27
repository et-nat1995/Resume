import type { ReactNode } from "react";
import styles from "./heading.module.css";

type HeadingProps = {
  level: 1 | 2;
  size?: "poster" | "chapter" | "panel";
  id?: string;
  children: ReactNode;
};

export function Heading({ level, size = "chapter", id, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} className={styles[size]}>
      {children}
    </Tag>
  );
}
