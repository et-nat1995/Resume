import { navigation } from "@/content/chapters";
import { profile } from "@/content/profile";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a href="#start">{profile.firstName}</a>
      <nav aria-label="Chapters">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
