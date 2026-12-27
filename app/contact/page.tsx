import ContactDetails from "@/components/ContactDetails";
import ContactForm from "@/components/ContactForm";
import Film from "@/components/Film";
import Reveal from "@/components/motion/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import { budgetRanges, services } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact", description: "Tell Orbit SoftLab what you want to build. Send a few lines and we will reply with questions and a first step.", path: "/contact" });

export default function ContactPage() {
  return (
    <section className="pb-20 pt-[136px] sm:pb-28 sm:pt-[150px]">
      <div className="container-x grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr]">
        <div>
          <TextReveal as="h1" immediate className="title-xl">
            Send it our way
          </TextReveal>
          <Reveal immediate delay={0.2}>
            <p className="lead mt-6 max-w-[460px]">An idea, a broken system, a deadline. A few plain sentences are enough to start.</p>
          </Reveal>
          <Film name="contact" alt="Envelopes fly around a dotted globe" melt priority sizes="(min-width: 1024px) 45vw, 100vw" className="-mx-5 mt-2 aspect-[7/6] sm:mx-0 lg:-ml-12" />
        </div>
        <Reveal immediate delay={0.15} className="lg:row-span-2 lg:pt-2">
          <ContactForm services={[...services.map((s) => s.title), "A job at Orbit SoftLab", "Something else"]} budgets={budgetRanges} />
        </Reveal>
        <ContactDetails />
      </div>
    </section>
  );
}
