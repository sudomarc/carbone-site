import { InformationPage } from "@/components/information-page";
import { getInformationPageMetadata } from "@/content/information-page-metadata";
import { informationPages } from "@/content/information-pages";

const page = informationPages["signaler-un-probleme"];

export const metadata = getInformationPageMetadata(page);

export default function Page() {
  return <InformationPage page={page} />;
}
