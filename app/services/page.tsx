import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import CTA from "@/components/CTA";
import Film from "@/components/Film";
import FilmHero from "@/components/FilmHero";
import Reveal from "@/components/motion/Reveal";
import { services } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description: "Custom software, UI/UX design, mobile apps, websites, AI and automation, and cybersecurity from one team.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <FilmHero film="services" alt="Six service icons travel on three rings around the Orbit SoftLab mark" title="Six services, one team" text="Take one, or let us carry the whole thing from the first sketch to the years after launch.">
        <Link href="/contact" className="btn btn-primary">
          Start your project <ArrowRight size={19} />
        </Link>
      </FilmHero>
      <section className="py-10 sm:py-16">
        <div className="container-x">
          {services.map((s, i) => (
            <article key={s.slug} className="grid items-center gap-2 border-t border-line py-12 lg:grid-cols-2 lg:gap-16 lg:py-8">
              <Film name={s.film} alt="" melt className={`-mx-5 aspect-[7/6] sm:mx-0 ${i % 2 ? "lg:order-2" : ""}`} />
              <Reveal>
                <h2 className="title-lg">{s.title}</h2>
                <p className="lead mt-5 max-w-[500px]">{s.short}</p>
                <ul className="mt-7 flex max-w-[520px] flex-wrap gap-2.5">
                  {s.includes.slice(0, 4).map((x) => (
                    <li key={x.title} className="rounded-full bg-white/[0.07] px-4 py-2 text-[15px]">
                      {x.title}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="btn btn-outline mt-8" aria-label={`More about ${s.title}`}>
                  See what is included <ArrowRight size={19} />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <CTA title="Not sure which one you need?" text="Describe the problem in your own words. We will tell you what we would do, and in which order." />
    </>
  );
}
