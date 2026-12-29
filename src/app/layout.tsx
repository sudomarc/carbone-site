import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { servicePages } from "@/content/seo";
import { siteConfig } from "@/content/site";
import { AssistantButton } from "@/components/assistant-button";
import { CookieConsent } from "@/components/cookie-consent";
import { MotionSystem } from "@/components/motion-system";
import "./globals.css";
import "./seo.css";
import "./pricing.css";
import "./project.css";
import "./project-placeholders.css";
import "./motion.css";
import "./neo-brutalisme.css";

const siteUrl = siteConfig.url + "/";
const pageTitle = "CARBONE — Création de sites web et applications en Guinée";
const pageDescription =
  "CARBONE, studio de développement à Conakry, crée des sites web et des applications pour entreprises, commerces, hôtels, écoles, agences immobilières et particuliers en Guinée.";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      additionalType: "https://schema.org/ProfessionalService",
      "@id": siteUrl + "#organization",
      name: siteConfig.name,
      alternateName: "CARBONE Studio",
      url: siteUrl,
      description: siteConfig.description,
      logo: {
        "@type": "ImageObject",
        url: siteUrl + "carbone-logo.svg",
        width: 448,
        height: 288,
      },

      foundingDate: "2024",
      knowsAbout: servicePages.map((service) => service.title),
      slogan: "Sites web et applications pour entreprises, commerces et particuliers en Guinée",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations CARBONE",
        itemListElement: servicePages.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            url: siteUrl + "services/" + service.slug + "/",
          },
        })),
      },
      sameAs: [
        siteConfig.githubUrl,
        "https://chatgpt.com/b/carbone-technologies",
        "https://www.threads.net/@marco__po",
      ],
      email: "contact@carbone-tech.online",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Conakry",
        addressCountry: "GN",
      },
      areaServed: [
        { "@type": "Country", name: "Guinée" },
        { "@type": "City", name: "Conakry" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "project inquiries",
          email: "contact@carbone-tech.online",
          url: siteUrl + "contact/",
          areaServed: "GN",
          availableLanguage: ["French", "English"],
        },
        {
          "@type": "ContactPoint",
          contactType: "AI assistant",
          name: "Assistant officiel CARBONE sur ChatGPT",
          url: "https://chatgpt.com/b/carbone-technologies",
          areaServed: "GN",
          availableLanguage: ["French", "English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "#website",
      url: siteUrl,
      name: "CARBONE — Studio numérique",
      inLanguage: "fr-FR",
      publisher: { "@id": siteUrl + "#organization" },
    },
    {
      "@type": "WebPage",
      "@id": siteUrl + "#webpage",
      url: siteUrl,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "fr-FR",
      isPartOf: { "@id": siteUrl + "#website" },
      about: { "@id": siteUrl + "#organization" },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "CARBONE",
  title: {
    default: pageTitle,
    template: "%s | CARBONE",
  },
  description: pageDescription,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "CARBONE" }],
  creator: "CARBONE",
  publisher: "CARBONE",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "CARBONE",
    title: pageTitle,
    description: pageDescription,
    images: [{
      url: "/icon-512.png",
      width: 512,
      height: 512,
      alt: "CARBONE — Studio numérique indépendant",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/icon-512.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#171c18" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable + " " + spaceGrotesk.variable + " h-full antialiased"}>
      <head>
        <link rel="icon" href="/carbone-mark.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon-512.png" />
        <link rel="manifest" href="/manifest.json" />
        {/* Applique le thème avant le premier rendu pour éviter le flash clair/sombre. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('carbone-theme');document.documentElement.dataset.theme=(t==='dark'||t==='light')?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <AssistantButton />
        <MotionSystem />
        <CookieConsent />
      </body>
    </html>
  );
}
