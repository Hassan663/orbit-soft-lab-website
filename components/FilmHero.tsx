import Film from "./Film";
import Reveal from "./motion/Reveal";
import TextReveal from "./motion/TextReveal";

type Props = { film: string; alt: string; title: React.ReactNode; text: string; back?: React.ReactNode; children?: React.ReactNode };

// Top of every inside page: words on the left, the page's own film on the right (below on phones).
export default function FilmHero({ film, alt, title, text, back, children }: Props) {
  return (
    <section className="relative overflow-hidden pt-[104px] lg:pt-[92px]">
      <div className="container-x relative grid items-center lg:min-h-[min(780px,calc(100vh-92px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
        <div className="relative z-10 pt-8 lg:py-16">
          {back && (
            <Reveal immediate duration={0.4} className="mb-5">
              {back}
            </Reveal>
          )}
          <TextReveal as="h1" immediate className="title-xl">
            {title}
          </TextReveal>
          <Reveal immediate delay={0.2}>
            <p className="lead mt-6 max-w-[520px]">{text}</p>
          </Reveal>
          {children && (
            <Reveal immediate delay={0.32} className="mt-9 flex flex-wrap gap-3">
              {children}
            </Reveal>
          )}
        </div>
        <Film name={film} alt={alt} melt controlsClass="bottom-5 right-5 lg:right-28 xl:right-36" priority sizes="(min-width: 1024px) 56vw, 100vw" className="-mx-5 aspect-[7/6] sm:-mx-8 lg:-ml-10 lg:-mr-24 xl:-mr-32" />
      </div>
    </section>
  );
}
