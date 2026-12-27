import CTA from "@/components/CTA";
import FilmHero from "@/components/FilmHero";
import WorkGrid from "@/components/WorkGrid";
import { WORK_LABEL } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description: "Mobile apps, web platforms, AI tools and connected products, shown by type with what was built for each one.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <FilmHero
        film="work"
        alt="Phones, a dashboard and a website turn on a lit platform"
        title="Apps and platforms, up close"
        text={WORK_LABEL === "peri" ? "Eight products built by PERI Studios, shown by type. Each page covers the problem and what was made." : "Eight concept projects that show how we think. Each page covers the problem and what we would make."}
      />
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <WorkGrid />
        </div>
      </section>
      <CTA title="Have something similar in mind?" />
    </>
  );
}
