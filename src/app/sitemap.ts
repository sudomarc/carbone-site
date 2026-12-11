import type { MetadataRoute } from "next";
import { servicePages } from "@/content/seo";
import { informationPages } from "@/content/information-pages";
import { legalPages } from "@/content/legal-pages";
import { siteConfig } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url + "/";

  return [
    { url: baseUrl },
    { url: baseUrl + "parlons-projet/" },
    ...servicePages.map((service) => ({
      url: baseUrl + "services/" + service.slug + "/",
    })),
    ...Object.keys(informationPages).map((slug) => ({
      url: baseUrl + slug + "/",
    })),
    ...Object.keys(legalPages).map((slug) => ({
      url: baseUrl + slug + "/",
    })),
  ];
}
