import { PixelButton, type Tone } from "@/components/atoms/pixel-button";
import { profile } from "@/content/profile";
import styles from "./contact-links.module.css";

const profiles = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

/** Every way to reach Tamir: the email button, then the profiles. */
export function ContactLinks({ tone }: { tone?: Tone }) {
  return (
    <div className={styles.links}>
      <PixelButton href={`mailto:${profile.email}`} tone={tone}>
        {profile.email}
      </PixelButton>
      <div className={styles.profiles}>
        {profiles.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="me noopener">
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
