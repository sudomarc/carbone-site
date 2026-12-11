import { InformationPage } from "@/components/information-page";
import { getInformationPageMetadata } from "@/content/information-page-metadata";
import { legalPages } from "@/content/legal-pages";

const page = legalPages["politique-de-confidentialite"];

export const metadata = getInformationPageMetadata(page);

export default function Page() {
  return <InformationPage page={page} />;
}
