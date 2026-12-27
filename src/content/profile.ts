export const profile = {
  firstName: "Tamir",
  lastName: "Natanov",
  jobTitle: "Frontend Technical Lead",
  employer: "American Express",
  city: "Phoenix",
  region: "AZ",
  country: "US",
  email: "et.natanov@gmail.com",
  github: "https://github.com/et-nat1995",
  linkedin: "https://www.linkedin.com/in/tamir-natanov-97661552/",
  siteUrl: "https://www.et-nat.com",
  description:
    "Tamir Natanov leads the front end of American Express Membership Rewards, used by more than 2 million people every month.",
} as const;

export const fullName = `${profile.firstName} ${profile.lastName}`;
