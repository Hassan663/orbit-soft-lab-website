import Link from "next/link";
import type { LegalPage as Data } from "@/data/legal";

export default function LegalPage({ data }: { data: Data }) {
  return (
    <div className="container-x grid gap-10 pb-24 pt-[136px] sm:pt-[160px] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20">
      <header className="lg:col-span-2">
        <h1 className="title-xl">
          {data.title} {data.highlight}
        </h1>
        <p className="lead mt-5 max-w-[620px]">{data.description}</p>
        <p className="mt-4 text-[15px] text-quiet">
          Last updated {new Date(data.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
        </p>
      </header>
      <nav aria-label="On this page" className="hidden lg:block">
        <ul className="sticky top-32 border-l border-line">
          {data.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block py-2 pl-5 text-[15px] text-body transition-colors hover:text-lime">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="prose-dark max-w-[720px] [&>section:first-child>h2]:mt-0">
        {data.sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
        <Link href="/contact" className="btn btn-outline !mt-12">
          Go to the contact page
        </Link>
      </div>
    </div>
  );
}
