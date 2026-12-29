import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/resume"].map((path) => ({ url: profile.siteUrl + path, lastModified: profile.updated }));
}
