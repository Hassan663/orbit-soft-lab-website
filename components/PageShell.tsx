import Footer from "./Footer";
import Navbar from "./Navbar";
import { navLinks, services } from "@/data/site";

// overflow-x-clip (not hidden) keeps position: sticky working.
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#content" className="btn btn-primary fixed left-4 top-4 z-[80] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <Navbar links={navLinks} services={services.map((s) => ({ title: s.title, href: `/services/${s.slug}`, icon: s.icon }))} />
      <main id="content" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
    </>
  );
}
