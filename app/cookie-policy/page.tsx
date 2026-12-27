import LegalPage from "@/components/LegalPage";
import { legalPages } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Cookie Policy", description: legalPages.cookies.description, path: "/cookie-policy" });

export default function Page() {
  return <LegalPage data={legalPages.cookies} />;
}
