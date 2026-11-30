import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "CARBONE — Collectif technologique indépendant",
    template: "%s | CARBONE",
  },
  description: siteConfig.description,
  keywords: [
    "CARBONE",
    "collectif technologique",
    "produits numériques",
    "développement logiciel",
    "innovation",
    "Guinée",
    "Conakry",
  ],
  authors: [{ name: "CARBONE" }],
  creator: "CARBONE",
  publisher: "CARBONE",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "fr_GN",
    url: siteConfig.url,
    siteName: "CARBONE",
    title: "CARBONE — Collectif technologique indépendant",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "CARBONE — Collectif technologique indépendant",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#111713",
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
    <html
      lang="fr"
      className={inter.variable + " " + spaceGrotesk.variable}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-fg)] antialiased">
        {children}
      </body>
    </html>
  );
}
