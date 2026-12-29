import { PixelButton, type Tone } from "@/components/atoms/pixel-button";
import { PixelLogo, type LogoName } from "@/components/atoms/pixel-logo";
import { profile } from "@/content/profile";
import styles from "./contact-links.module.css";

const profiles: { label: string; href: string; logo: LogoName }[] = [
  { label: "LinkedIn", href: profile.linkedin, logo: "linkedin" },
  { label: "GitHub", href: profile.github, logo: "github" },
];

/** Every way to reach Tamir: the email button, the resume, then the profiles. */
export function ContactLinks({ tone }: { tone?: Tone }) {
  return (
    <div className={styles.links}>
      <PixelButton href={`mailto:${profile.email}`} tone={tone}>
        {profile.email}
      </PixelButton>
      <div className={styles.profiles}>
        <PixelButton href="/resume" tone={tone}>
          Resume
        </PixelButton>
        {profiles.map(({ label, href, logo }) => (
          <PixelButton
            key={label}
            href={href}
            tone={tone}
            className={styles.profile}
            target="_blank"
            rel="me noopener"
            aria-label={label}
            title={label}
          >
            <PixelLogo name={logo} />
          </PixelButton>
        ))}
      </div>
    </div>
  );
}
