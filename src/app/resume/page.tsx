import type { Metadata } from "next";
import { ResumePage } from "@/components/templates/resume-page";
import { fullName, profile } from "@/content/profile";
import openGraphImage from "../opengraph-image.png";

const title = `${fullName} Resume | ${profile.headline}`;
const description = `Resume of ${fullName}, frontend engineer in ${profile.city}, ${profile.region}: 7+ years of React, Next.js and React Native at American Express and GymnasticBodies.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume" },
  openGraph: { title, description, url: "/resume", siteName: fullName, type: "profile", images: openGraphImage.src },
};

export default function Page() {
  return <ResumePage />;
}
