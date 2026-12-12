import type { MetadataRoute } from "next";
import { servicePages } from "@/content/seo";
import { informationPages } from "@/content/information-pages";
import { legalPages } from "@/content/legal-pages";
import { siteConfig } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url + "/";

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: baseUrl + "parlons-projet/", changeFrequency: "monthly", priority: 0.8 },
    ...servicePages.map((service) => ({
      url: baseUrl + "services/" + service.slug + "/",
      changeFrequency: "monthly",
      priority: 0.9,
    })),
    ...Object.keys(informationPages).map((slug) => ({
      url: baseUrl + slug + "/",
    })),
    ...Object.keys(legalPages).map((slug) => ({
      url: baseUrl + slug + "/",
    })),
  ];
}
