import type { Metadata } from "next";
import type { InformationPageData } from "@/content/information-pages";
import { siteConfig } from "@/content/site";

export function getInformationPageMetadata(page: InformationPageData): Metadata {
  const canonical = siteConfig.url + "/" + page.slug + "/";
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: canonical,
      siteName: "CARBONE",
      title: page.title,
      description: page.description,
      images: [{
        url: "/carbone-social.svg",
        width: 512,
        height: 512,
        alt: "CARBONE — Studio technologique indépendant",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: ["/carbone-social.svg"],
    },
  };
}
