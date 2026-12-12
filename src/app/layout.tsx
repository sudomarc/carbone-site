import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { servicePages } from "@/content/seo";
import { siteConfig } from "@/content/site";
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
const pageTitle = "CARBONE — Sites web, applications et plateformes métier";
const pageDescription =
  "CARBONE conçoit et développe des sites web, des applications web et mobiles et des plateformes métier. Découvrez les prestations et les réalisations du studio.";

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
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "project inquiries",
          url: siteConfig.githubUrl,
          availableLanguage: ["French"],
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
      url: "/carbone-social.svg",
      width: 512,
      height: 512,
      alt: "CARBONE — Studio numérique indépendant",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/carbone-social.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f2",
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
        <link rel="apple-touch-icon" href="/carbone-mark.svg" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <a
          className="carbone-assistant-button"
          href="https://chatgpt.com/b/carbone-technologies"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discuter avec l'assistant Carbone sur ChatGPT (nouvel onglet)"
        >
          Discuter avec Carbone
        </a>
        <MotionSystem />
        <CookieConsent />
      </body>
    </html>
  );
}
