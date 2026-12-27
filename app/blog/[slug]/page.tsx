import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowLeft from "lucide-react/dist/esm/icons/arrow-left";
import CTA from "@/components/CTA";
import Film from "@/components/Film";
import Reveal from "@/components/motion/Reveal";
import TextReveal from "@/components/motion/TextReveal";
import { posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: Props) {
  const p = posts.find((x) => x.slug === params.slug);
  return p ? pageMetadata({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, image: `/media/${p.film}.webp`, type: "article" }) : {};
}

export default function PostPage({ params }: Props) {
  const p = posts.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <article className="pt-[136px] sm:pt-[160px]">
        <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8">
          <Reveal immediate duration={0.4}>
            <Link href="/blog" className="inline-flex min-h-[44px] items-center gap-2 font-medium text-lime underline-offset-4 hover:underline">
              <ArrowLeft size={18} /> All articles
            </Link>
          </Reveal>
          <TextReveal as="h1" immediate className="title-lg mt-4">
            {p.title}
          </TextReveal>
          <Reveal immediate delay={0.15}>
            <p className="lead mt-5">{p.excerpt}</p>
            <p className="mt-5 text-[15px] text-quiet">
              {p.category}, {p.readTime}
            </p>
          </Reveal>
          <Film name={p.film} alt="" melt priority sizes="820px" className="-mx-5 mt-4 aspect-[7/5] sm:mx-0" />
          <div className="prose-dark mt-6">
            {p.content.map((b, i) =>
              b.type === "h2" ? (
                <h2 key={i}>{b.text}</h2>
              ) : b.type === "ul" ? (
                <ul key={i}>
                  {b.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              ) : b.type === "quote" ? (
                <blockquote key={i}>{b.text}</blockquote>
              ) : (
                <p key={i}>{b.text}</p>
              )
            )}
          </div>
        </div>
      </article>
      <section className="py-20">
        <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8">
          <h2 className="font-heading text-[24px] font-semibold tracking-[-0.03em]">Read next</h2>
          <ul className="mt-6 border-t border-line">
            {more.map((m) => (
              <li key={m.slug} className="border-b border-line">
                <Link href={`/blog/${m.slug}`} className="block py-5 font-heading text-[19px] font-semibold tracking-[-0.02em] transition-colors hover:text-lime">
                  {m.title}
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
