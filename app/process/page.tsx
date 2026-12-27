import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import CTA from "@/components/CTA";
import ProcessFilm from "@/components/ProcessFilm";
import Reveal from "@/components/motion/Reveal";
import Stagger from "@/components/motion/Stagger";
import TextReveal from "@/components/motion/TextReveal";
import { processSteps, workingWithUs } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Process", description: "Five stages from first call to launch, with what happens and what you receive at each one.", path: "/process" });

export default function ProcessPage() {
  return (
    <>
      <section className="pt-[136px] sm:pt-[160px]">
        <div className="container-x">
          <TextReveal as="h1" immediate className="title-xl max-w-[820px]">
            You always know what comes next
          </TextReveal>
          <Reveal immediate delay={0.2}>
            <p className="lead mt-6 max-w-[580px]">Every project passes the same five gates. Nothing moves to the next one until you have seen it and agreed.</p>
          </Reveal>
          <div className="mt-4">
            <ProcessFilm steps={processSteps.map(({ title, at, text }) => ({ title, at, text }))} />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="container-x">
          <TextReveal className="title-lg max-w-[620px]">What happens at each gate</TextReveal>
          <ol className="mt-12">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.title} className="grid gap-5 border-t border-line py-10 last:border-b lg:grid-cols-[1fr_1.2fr_0.9fr] lg:gap-14 lg:py-14">
                <h3 className="flex items-baseline gap-5 font-heading text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold tracking-[-0.03em]">
                  <span className="text-lime">{i + 1}</span> {s.title}
                </h3>
                <p className="text-[17px] leading-8 text-body">{s.details}</p>
                <div>
                  <h4 className="font-medium text-lime">You get</h4>
                  <ul className="mt-2 grid gap-1.5 leading-7">
                    {s.outputs.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <div>
            <TextReveal className="title-lg">What it is like to work with us</TextReveal>
            <Link href="/about" className="link-arrow mt-6 min-h-[44px]">
              About Orbit SoftLab <ArrowRight size={18} />
            </Link>
          </div>
          <Stagger as="dl" className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {workingWithUs.map((w) => (
              <div key={w.title}>
                <dt className="title-sm">{w.title}</dt>
                <dd className="mt-2 leading-7 text-body">{w.text}</dd>
              </div>
            ))}
          </Stagger>
        </div>
      </section>
      <CTA title="Ready for the first gate?" text="It starts with a conversation. Tell us what you are trying to change and we will take it from there." />
    </>
  );
}
