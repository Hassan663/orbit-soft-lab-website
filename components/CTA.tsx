import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Reveal from "./motion/Reveal";
import TextReveal from "./motion/TextReveal";
import Magnetic from "./motion/Magnetic";
import { LogoMark } from "./Logo";

type Props = { title?: string; text?: string; button?: string };

export default function CTA({
  title = "Tell us what you want to build",
  text = "Write a few lines about the idea or the problem. We will reply with honest questions and a sensible first step.",
  button = "Start your project",
}: Props) {
  return (
    <section className="pb-4 pt-10 sm:pt-16">
      <div className="mx-auto max-w-[1384px] px-3 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] bg-lime px-6 py-16 text-ink-deep sm:rounded-[44px] sm:px-14 sm:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 hidden h-[620px] w-[620px] -translate-y-1/2 md:block">
            <svg viewBox="0 0 100 100" className="animate-orbit absolute inset-0 h-full w-full">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#0B0B0B" strokeOpacity=".22" strokeWidth=".3" />
              <circle cx="96" cy="50" r="2" fill="#0B0B0B" />
              <circle cx="20" cy="85" r="1.1" fill="#0B0B0B" />
            </svg>
            <LogoMark id="cta" flat="#0B0B0B" className="absolute inset-[23%] h-[54%] w-[54%]" />
          </div>
          <div className="relative max-w-[640px]">
            <TextReveal className="title-xl">{title}</TextReveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[520px] text-[18px] font-medium leading-[1.6]">{text}</p>
              <Magnetic className="mt-9">
                <Link href="/contact" className="btn btn-dark">
                  {button} <ArrowRight size={19} />
                </Link>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
