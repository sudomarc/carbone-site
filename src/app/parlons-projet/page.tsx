import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProjectWizard } from "@/components/project-wizard";
import { siteConfig } from "@/content/site";

const pageTitle = "Parlons projet — Formules et demande courte";
const pageDescription =
  "Choisissez une formule, puis envoyez votre demande en trois étapes courtes : besoin, budget facultatif, numéro WhatsApp.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/parlons-projet/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteConfig.url + "/parlons-projet/",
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

export default function ParlonsProjetPage() {
  return (
    <>
      <Header />
      <main className="project-intake-page" id="main-content">
        <ProjectWizard />
      </main>
      <Footer />
    </>
  );
}
