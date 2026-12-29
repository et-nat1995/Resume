import { fullName, profile } from "./profile";
import { amexRole, gymnasticBodiesRole } from "./roles";
import type { Chapter } from "./types";

export const chapters: Chapter[] = [
  {
    id: "start",
    timeOfDay: "dawn",
    title: fullName,
    context: `${profile.headline}, ${profile.city}, ${profile.region}`,
    body: "I lead the React front end of American Express Membership Rewards, used by more than 2 million people every month.",
    showContact: true,
  },
  {
    id: "switch",
    timeOfDay: "morning",
    title: "I traded marketing for code",
    context: "2018",
    body: "I left a marketing manager’s desk, trained full-stack at the University of Arizona, and became an engineer two months later.",
  },
  {
    id: "gymnasticbodies",
    timeOfDay: "noon",
    title: "I rebuilt a platform for 50,000 people",
    context: "GymnasticBodies, 2019 to 2022",
    body: "I replaced its WordPress front end with React and Next.js, then created the iOS and Android app from scratch.",
    role: gymnasticBodiesRole,
  },
  {
    id: "amex",
    timeOfDay: "sunset",
    title: "I set the standard for Amex rewards",
    context: "React Tech Lead at American Express, 2022 to today",
    stats: [
      { value: "200,000+", label: "enrollments from my redesign" },
      { value: "10s to 5s", label: "load time, halved across markets" },
      { value: "4", label: "engineers I mentor" },
    ],
    role: amexRole,
  },
  {
    id: "skills",
    timeOfDay: "underground",
    title: "My roots run deep",
    body: "7+ years shipping React and React Native. TypeScript on my own time.",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Redux",
      "React Native",
      "Micro-frontends",
      "Accessibility",
      "Testing",
      "TypeScript",
    ],
  },
  {
    id: "contact",
    timeOfDay: "night",
    title: "Bring me your hardest front end",
    body: "I architect it, lead the team and ship it. After hours: raising a family, adventures with my kids, gardening, cooking and video games.",
    showContact: true,
  },
];

export const navigation = [
  { label: "Work", href: "#gymnasticbodies" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
