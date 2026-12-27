export type TimeOfDay = "dawn" | "morning" | "noon" | "sunset" | "underground" | "night";

export type Stat = {
  value: string;
  label: string;
};

export type Role = {
  company: string;
  title: string;
  period: string;
  achievements: { headline: string; detail: string }[];
};

/** One stop in the garden. The order of chapters is the order of the walk. */
export type Chapter = {
  id: string;
  timeOfDay: TimeOfDay;
  title: string;
  /** Where and when, such as "GymnasticBodies, 2019 to 2022". */
  context?: string;
  body?: string;
  stats?: Stat[];
  /** Opens in a panel, for visitors who want the full story. */
  role?: Role;
  /** Grows as roots, in the order they were learned. */
  skills?: string[];
  /** Shows the email button and the profile links. */
  showContact?: boolean;
};
