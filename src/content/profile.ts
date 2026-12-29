export const profile = {
  firstName: "Tamir",
  lastName: "Natanov",
  jobTitle: "Frontend Technical Lead",
  headline: "Frontend Engineer & React Tech Lead",
  employer: "American Express",
  certificate: "Web Development Certificate",
  school: "University of Arizona",
  city: "Phoenix",
  region: "AZ",
  country: "US",
  email: "et.natanov@gmail.com",
  github: "https://github.com/et-nat1995",
  linkedin: "https://www.linkedin.com/in/tamir-natanov-97661552/",
  siteUrl: "https://www.et-nat.com",
  description:
    "Frontend engineer in Phoenix, AZ. Tamir Natanov leads React development for American Express Membership Rewards, used by more than 2 million people a month.",
  /** When the words on the site last changed. Search engines read it. */
  updated: "2026-12-29",
} as const;

export const fullName = `${profile.firstName} ${profile.lastName}`;
