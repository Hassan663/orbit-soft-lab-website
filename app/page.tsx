import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Accordion from "@/components/Accordion";
import CTA from "@/components/CTA";
import Film from "@/components/Film";
import ProcessFilm from "@/components/ProcessFilm";
import ServiceDial from "@/components/ServiceDial";
import Statement from "@/components/Statement";
import WorkCard from "@/components/WorkCard";
import Magnetic from "@/components/motion/Magnetic";
import Reveal from "@/components/motion/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import { faqs, processSteps, projects, services } from "@/data/site";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const featured = ["digital-wallet", "construction-site-platform", "ai-skincare-app", "ev-charging-app"].map((s) => projects.find((p) => p.slug === s)!);

export default function Home() {
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg` };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="relative overflow-hidden pt-[104px] lg:pt-0">
        <div className="container-x relative grid items-center lg:min-h-[min(900px,100vh)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="relative z-10 pt-8 lg:pt-[100px]">
            <TextReveal as="h1" immediate className="display">
              Orbit your <span className="text-lime">vision</span>
            </TextReveal>
            <Reveal immediate delay={0.2}>
              <p className="lead mt-7 max-w-[470px]">We design and build the software, apps, websites and AI that your business runs on.</p>
            </Reveal>
            <Reveal immediate delay={0.32} className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/contact" className="btn btn-primary">
                  Start your project <ArrowRight size={19} />
                </Link>
              </Magnetic>
              <Link href="/work" className="btn btn-outline">
                See the work
              </Link>
            </Reveal>
          </div>
          <Film name="hero" alt="A glass planet with apps, dashboards and phones in orbit around it" melt controlsClass="bottom-5 right-5 lg:right-28 xl:right-40" priority sizes="(min-width: 1024px) 64vw, 100vw" className="-mx-5 aspect-[6/5] sm:-mx-8 lg:-ml-24 lg:-mr-24 lg:mt-14 xl:-mr-36" />
        </div>
      </section>

      <section id="services" className="py-20 sm:py-28">
        <div className="container-x">
          <TextReveal className="title-xl max-w-[760px]">Everything your product needs, in one orbit</TextReveal>
          <Reveal className="mt-12 lg:mt-14">
            <ServiceDial items={services.map(({ slug, title, short, film, icon }) => ({ slug, title, short, film, icon }))} />
          </Reveal>
        </div>
      </section>

      <Statement
        parts={["Good software goes quiet. Orders arrive, teams see the same numbers, customers get an answer at midnight,", { lime: "and nobody has to think about how." }]}
      />

      <section className="py-10 sm:py-16">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
          <Film name="ai" alt="A small robot sorts message cards moving along a belt" melt className="-mx-5 aspect-[7/6] sm:-mx-8 lg:mr-0 lg:-ml-16" />
          <div>
            <TextReveal className="title-lg">Give the repetitive work to someone who never gets bored</TextReveal>
            <Reveal delay={0.1}>
              <p className="lead mt-6">
                Our AI assistants answer customers, read invoices and move data between your tools. You set the limits, and a person approves anything that matters.
              </p>
              <Link href="/services/ai-automation" className="link-arrow mt-7 min-h-[44px] text-[17px]">
                How we build AI assistants <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <TextReveal className="title-xl max-w-[720px]">Apps and platforms with a job to do</TextReveal>
            <Link href="/work" className="btn btn-outline">
              All projects <ArrowRight size={19} />
            </Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-20">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.1} className={i % 2 ? "md:mt-24" : ""}>
                <WorkCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <TextReveal className="title-xl max-w-[680px]">From first call to launch, one clear path</TextReveal>
            <Reveal delay={0.1}>
              <p className="lead max-w-[460px] lg:ml-auto">Five stages. At each one you know what you are getting, what it costs and what comes next.</p>
            </Reveal>
          </div>
          <div className="mt-6">
            <ProcessFilm steps={processSteps.map(({ title, at, text }) => ({ title, at, text }))} />
          </div>
          <Link href="/process" className="link-arrow mt-12 min-h-[44px] text-[17px]">
            See each stage in detail <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <TextReveal className="title-lg">Questions people ask first</TextReveal>
            <Reveal delay={0.1}>
              <p className="lead mt-5 max-w-[360px]">Yours is not here? Ask it in the form and a person will answer.</p>
            </Reveal>
          </div>
          <Reveal>
            <Accordion items={faqs} name="faq" />
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
