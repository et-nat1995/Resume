import type { Role } from "./types";

export const amexRole: Role = {
  company: "American Express",
  title: "Engineer III, Frontend Technical Lead",
  period: "2022 to today",
  achievements: [
    {
      headline: "Led the Platinum Offers redesign",
      detail: "Set the technical approach across product, design and backend. The launch drove more than 200,000 new enrollments.",
    },
    {
      headline: "Architected how the rewards page renders",
      detail: "I decide what loads first, and what runs on the server or in the browser, for customers in more than 10 markets.",
    },
    {
      headline: "Cut another 500 ms from page load",
      detail: "Redemption tabs now fetch data only when a customer opens them. Production monitoring confirmed the gain.",
    },
    {
      headline: "Drove a migration across 25 API endpoints",
      detail: "Feature flags gave us staged releases and instant rollback. Another team adopted my shared tools and rollout guide.",
    },
    {
      headline: "Launched a new market end to end",
      detail: "Owned it from scope to release, and opened rewards to cards and account holders that were never supported before.",
    },
    {
      headline: "Pioneered an AI workflow for delivery",
      detail: "Built a GitHub Copilot workspace that carries a Jira story through code, tests and pull request.",
    },
    {
      headline: "Championed accessibility",
      detail: "Led WCAG AA improvements, with automated checks guarding every pull request.",
    },
  ],
};

export const gymnasticBodiesRole: Role = {
  company: "GymnasticBodies",
  title: "Software Engineer",
  period: "2019 to 2022",
  achievements: [
    {
      headline: "Owned the entire front end",
      detail: "As the only frontend developer, I delivered every page and customer experience, on web and mobile.",
    },
    {
      headline: "Rebuilt the web platform",
      detail: "Replaced WordPress with React and Next.js, so more than 50,000 users could stream workouts and schedule training.",
    },
    {
      headline: "Created the mobile app from scratch",
      detail: "Took it from requirements and design to iOS and Android with React Native, including in-app purchases.",
    },
  ],
};
