import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import FilmHero from "@/components/FilmHero";
import Reveal from "@/components/motion/Reveal";
import { posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Insights", description: "Short, practical articles on planning, designing, building and protecting digital products.", path: "/blog" });

export default function BlogPage() {
  return (
    <>
      <FilmHero film="insights" alt="A book turns its pages while ideas rise from it" title="Worth knowing before you build" text="Short, practical reads on planning, design, AI, speed and security." />
      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="relative aspect-[7/5] overflow-hidden rounded-[24px] border border-line transition-colors group-hover:border-lime/50">
                  <Image src={`/media/${p.film}.webp`} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-5 text-[15px] text-quiet">
                  {p.category}, {p.readTime}
                </p>
                <h2 className="mt-2 font-heading text-[21px] font-semibold leading-snug tracking-[-0.025em] transition-colors group-hover:text-lime">{p.title}</h2>
                <p className="mt-2 leading-7 text-body">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
