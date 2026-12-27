import Image from "next/image";
import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import UserRound from "lucide-react/dist/esm/icons/user-round";
import CTA from "@/components/CTA";
import FilmHero from "@/components/FilmHero";
import Statement from "@/components/Statement";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import TextReveal from "@/components/motion/TextReveal";
import { SHOW_PLACEHOLDERS, team, values } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About", description: "Orbit SoftLab is a software company working across the UAE and Pakistan. What we care about and who you will work with.", path: "/about" });

export default function AboutPage() {
  const people = team.filter((m) => m.name || SHOW_PLACEHOLDERS);
  return (
    <>
      <FilmHero film="logo" alt="The Orbit SoftLab mark in three dimensions, with a small planet circling it" title="We keep your product moving" text="Orbit SoftLab is a software company working across the UAE and Pakistan. Design, engineering, AI and security sit in the same team.">
        <Link href="/contact" className="btn btn-primary">
          Talk to us <ArrowRight size={19} />
        </Link>
      </FilmHero>

      <Statement parts={["An orbit holds because two things stay in balance. For us that is", { lime: "what you want to build" }, "and", { lime: "what will really work for the people using it." }]} />

      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <TextReveal className="title-lg">What we care about</TextReveal>
          <Stagger as="dl" className="mt-10 grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
            {values.map((v) => (
              <div key={v.title} className="border-b border-line py-8">
                <dt className="font-heading text-[clamp(1.4rem,2vw,1.8rem)] font-semibold tracking-[-0.03em]">{v.title}</dt>
                <dd className="mt-2.5 max-w-[480px] text-[17px] leading-7 text-body">{v.text}</dd>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      {people.length > 0 && (
        <section className="py-12 sm:py-16">
          <div className="container-x">
            <TextReveal className="title-lg">The people you will work with</TextReveal>
            <Stagger as="ul" className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
              {people.map((m) => (
                <li key={m.role}>
                  <div className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[24px] ${m.photo ? "" : "border border-dashed border-white/25 bg-ink-card"}`}>
                    {m.photo ? <Image src={m.photo} alt={m.name ?? m.role} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" /> : <UserRound size={64} strokeWidth={1} className="text-white/30" />}
                    {!m.name && <span className="placeholder-tag absolute left-4 top-4 bg-ink-deep/80">Placeholder</span>}
                  </div>
                  <h3 className="title-sm mt-5">{m.name ?? "Name and photo"}</h3>
                  <p className="mt-1 text-lime">{m.role}</p>
                  <p className="mt-2 leading-7 text-body">{m.about}</p>
                </li>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-center justify-between gap-8 border-y border-line py-12">
            <div>
              <h2 className="title-lg">Want to build with us?</h2>
              <p className="lead mt-3">See how we work and send us something you are proud of.</p>
            </div>
            <Link href="/careers" className="btn btn-outline">
              Careers <ArrowRight size={19} />
            </Link>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
