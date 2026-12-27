import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Check from "lucide-react/dist/esm/icons/check";
import Accordion from "@/components/Accordion";
import CTA from "@/components/CTA";
import FilmHero from "@/components/FilmHero";
import WorkCard from "@/components/WorkCard";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import TextReveal from "@/components/motion/TextReveal";
import { projects, services } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export function generateMetadata({ params }: Props) {
  const s = services.find((x) => x.slug === params.slug);
  return s ? pageMetadata({ title: s.title, description: s.short, path: `/services/${s.slug}`, image: `/media/${s.film}.webp` }) : {};
}

const alts: Record<string, string> = {
  software: "Software modules slide together into one core",
  design: "Screens are layered and arranged beside color samples",
  mobile: "A phone rises from a ring of app icons",
  website: "A website, a dashboard and a phone screen circle a dotted globe",
  ai: "A small robot sorts message cards moving along a belt",
  security: "A lock inside a shield of glowing hexagons turns threats away",
};

export default function ServicePage({ params }: Props) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const work = s.related.map((r) => projects.find((p) => p.slug === r)).filter((p) => !!p);
  const others = services.filter((x) => x.slug !== s.slug);
  return (
    <>
      <FilmHero
        film={s.film}
        alt={alts[s.film]}
        title={s.headline}
        text={s.lead}
        back={
          <Link href="/services" className="font-medium text-lime underline-offset-4 hover:underline">
            {s.title}
          </Link>
        }
      >
        <Link href="/contact" className="btn btn-primary">
          Start your project <ArrowRight size={19} />
        </Link>
      </FilmHero>

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <TextReveal className="title-lg">What we can take care of</TextReveal>
          <Stagger as="dl" className="mt-10 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {s.includes.map((x) => (
              <div key={x.title} className="border-b border-line py-7">
                <dt className="title-sm">{x.title}</dt>
                <dd className="mt-2 leading-7 text-body">{x.text}</dd>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
          <div>
            <TextReveal className="title-lg">How it goes</TextReveal>
            <ol className="mt-10">
              {s.steps.map((x, i) => (
                <Reveal as="li" key={x.title} className="relative flex gap-6 pb-10 last:pb-0">
                  {i < s.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[23px] top-12 w-px bg-line" />}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-lime/60 font-heading text-[17px] font-semibold text-lime">{i + 1}</span>
                  <div className="pt-2.5">
                    <h3 className="title-sm">{x.title}</h3>
                    <p className="mt-2 max-w-[520px] leading-7 text-body">{x.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="self-start rounded-[32px] bg-lime p-8 text-ink-deep sm:p-10 lg:sticky lg:top-32">
            <h2 className="font-heading text-[26px] font-semibold tracking-[-0.03em]">What you receive</h2>
            <ul className="mt-6 grid gap-4 text-[18px] font-medium leading-7">
              {s.receive.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check size={22} strokeWidth={2.6} className="mt-1 shrink-0" /> {x}
                </li>
              ))}
            </ul>
            <h3 className="mt-9 border-t border-ink-deep/20 pt-6 font-heading text-[18px] font-semibold">Tools we use</h3>
            <p className="mt-2 text-[17px] leading-7">{s.tech.join(", ")}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <TextReveal className="title-lg">Work of this kind</TextReveal>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {work.map((p) => (
              <Reveal key={p.slug}>
                <WorkCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <TextReveal className="title-lg">Good to know</TextReveal>
          <Reveal>
            <Accordion items={s.faqs} name="service-faq" />
          </Reveal>
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <h2 className="title-sm">Other services</h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="flex h-12 items-center rounded-full border border-white/20 px-5 font-medium transition-colors hover:border-lime hover:text-lime">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTA />
    </>
  );
}
