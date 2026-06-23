import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: profile.canonicalUrl, lastModified: new Date(), priority: 1 }];
}
