import LegalPage from "@/components/LegalPage";
import { legalPages } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms of Service", description: legalPages.terms.description, path: "/terms-of-service" });

export default function Page() {
  return <LegalPage data={legalPages.terms} />;
}
