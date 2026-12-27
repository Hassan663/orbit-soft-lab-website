import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowLeft from "lucide-react/dist/esm/icons/arrow-left";
import CTA from "@/components/CTA";
import WorkCard from "@/components/WorkCard";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import TextReveal from "@/components/motion/TextReveal";
import { WORK_LABEL, projects, services, workCredit } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: Props) {
  const p = projects.find((x) => x.slug === params.slug);
  return p ? pageMetadata({ title: p.title, description: p.line, path: `/work/${p.slug}`, image: `/media/${p.image}.webp` }) : {};
}

export default function ProjectPage({ params }: Props) {
  const i = projects.findIndex((x) => x.slug === params.slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = [1, 2].map((n) => projects[(i + n) % projects.length]);
  const facts: [string, React.ReactNode][] = [
    ["Field", p.field],
    [WORK_LABEL === "peri" ? "Built by" : "Type", WORK_LABEL === "peri" ? workCredit.replace("Built by ", "") : workCredit],
    ["Technology", p.tech.join(", ")],
    [
      "Services",
      p.services.map((s, n) => {
        const v = services.find((x) => x.slug === s)!;
        return (
          <span key={s}>
            {n > 0 && ", "}
            <Link href={`/services/${s}`} className="text-lime underline-offset-4 hover:underline">
              {v.title}
            </Link>
          </span>
        );
      }),
    ],
  ];
  return (
    <>
      <section className="pt-[136px] sm:pt-[160px]">
        <div className="container-x">
          <Reveal immediate duration={0.4}>
            <Link href="/work" className="inline-flex min-h-[44px] items-center gap-2 font-medium text-lime underline-offset-4 hover:underline">
              <ArrowLeft size={18} /> All projects
            </Link>
          </Reveal>
          <TextReveal as="h1" immediate className="title-xl mt-4 max-w-[900px]">
            {p.title}
          </TextReveal>
          <Reveal immediate delay={0.15}>
            <p className="lead mt-6 max-w-[620px]">{p.line}</p>
          </Reveal>
          <Reveal immediate delay={0.25} className="mt-12">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] border border-line sm:aspect-[2/1]">
                <Image src={`/media/${p.image}.webp`} alt={`Illustration of a ${p.title.toLowerCase()}`} fill priority sizes="(min-width: 1320px) 1256px, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 text-[15px] text-quiet">An illustration of this kind of product, not a picture of the finished screens.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <dl className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="border-b border-line py-6">
                <dt className="text-[15px] text-quiet">{k}</dt>
                <dd className="mt-1.5 font-medium leading-7">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
            <TextReveal className="title-lg">The problem</TextReveal>
            <Reveal>
              <p className="text-[20px] leading-[1.65] text-white/85 sm:text-[23px]">{p.problem}</p>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
            <TextReveal className="title-lg">{WORK_LABEL === "peri" ? "What was built" : "What it includes"}</TextReveal>
            <Stagger as="dl" className="border-t border-line">
              {p.built.map((b) => (
                <div key={b.title} className="grid gap-1 border-b border-line py-5 sm:grid-cols-2 sm:gap-6">
                  <dt className="title-sm">{b.title}</dt>
                  <dd className="leading-7 text-body">{b.text}</dd>
                </div>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <TextReveal className="title-lg">More projects</TextReveal>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {next.map((n) => (
              <WorkCard key={n.slug} project={n} />
            ))}
          </div>
        </div>
      </section>
      <CTA title="Planning something like this?" />
    </>
  );
}
