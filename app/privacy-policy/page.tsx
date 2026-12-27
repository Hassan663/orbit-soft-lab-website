import LegalPage from "@/components/LegalPage";
import { legalPages } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: legalPages.privacy.description, path: "/privacy-policy" });

export default function Page() {
  return <LegalPage data={legalPages.privacy} />;
}
