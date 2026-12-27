import { chapters } from "@/content/chapters";
import { fullName, profile } from "@/content/profile";

/** Tells search engines who this page is about. See https://schema.org/ProfilePage. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: fullName,
    jobTitle: profile.jobTitle,
    description: profile.description,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    worksFor: { "@type": "Organization", name: profile.employer },
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.city,
      addressRegion: profile.region,
      addressCountry: profile.country,
    },
    knowsAbout: chapters.flatMap(({ skills = [] }) => skills),
  },
};
