import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePage } from "@/components/seo/service-page";
import { servicePages } from "@/content/seo";
import { siteConfig } from "@/content/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) return {};

  const canonical = siteConfig.url + "/services/" + service.slug + "/";
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url: canonical,
      siteName: "CARBONE",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{
        url: "/carbone-social.svg",
        width: 512,
        height: 512,
        alt: "CARBONE — Studio numérique indépendant",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: ["/carbone-social.svg"],
    },
  };
}

export default async function ServiceLandingPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();
  return <ServicePage service={service} />;
}
