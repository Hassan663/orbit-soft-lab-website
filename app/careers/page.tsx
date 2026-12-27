import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import CTA from "@/components/CTA";
import FilmHero from "@/components/FilmHero";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import TextReveal from "@/components/motion/TextReveal";
import { SHOW_PLACEHOLDERS, careersValues, jobs } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Careers", description: "How Orbit SoftLab works and which roles are open.", path: "/careers" });

export default function CareersPage() {
  return (
    <>
      <FilmHero film="careers" alt="A friendly robot helmet with skill icons circling it" title="Join the crew" text="We are engineers, designers and problem solvers who like seeing real people use what we make." />
      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <TextReveal className="title-lg">How we work</TextReveal>
          <Stagger as="dl" className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {careersValues.map((w) => (
              <div key={w.title}>
                <dt className="title-sm">{w.title}</dt>
                <dd className="mt-2 leading-7 text-body">{w.text}</dd>
              </div>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <TextReveal className="title-lg">Open roles</TextReveal>
          {jobs.length ? (
            <ul className="mt-8 border-t border-line">
              {jobs.map((j) => (
                <li key={j.title} className="border-b border-line">
                  <Link href="/contact" className="group flex flex-wrap items-center justify-between gap-4 py-7 transition-colors hover:text-lime">
                    <span className="font-heading text-[22px] font-semibold tracking-[-0.025em]">{j.title}</span>
                    <span className="flex items-center gap-4 text-body">
                      {j.type}, {j.location} <ArrowRight size={20} className="text-lime" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="mt-8 rounded-[28px] border border-dashed border-white/25 p-8 sm:p-10">
              {SHOW_PLACEHOLDERS && <span className="placeholder-tag mb-4">Placeholder: real roles go here</span>}
              <p className="text-[19px] font-medium">There are no open roles listed right now.</p>
              <p className="mt-2 max-w-[560px] leading-7 text-body">We still like to hear from good people. Tell us what you do and add a link to your work.</p>
            </Reveal>
          )}
        </div>
      </section>
      <CTA title="Show us what you have made" text="A link to your work and two lines about yourself is enough." button="Introduce yourself" />
    </>
  );
}
