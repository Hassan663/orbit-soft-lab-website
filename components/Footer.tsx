import Link from "next/link";
import { LogoHorizontal, Wordmark } from "./Logo";
import { SITE, footerColumns, socials } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-deep pt-20">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="group inline-block" aria-label="Orbit SoftLab, home">
              <LogoHorizontal id="foot" className="h-[52px] w-auto" />
            </Link>
            <p className="mt-6 max-w-[280px] leading-7 text-body">Software, apps, websites and AI for businesses in the UAE, Pakistan and beyond.</p>
            {socials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-arrow text-[15px]">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {footerColumns.map((c) => (
            <nav key={c.heading} aria-label={c.heading}>
              <h2 className="text-[15px] font-semibold text-white">{c.heading}</h2>
              <ul className="mt-4">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-[36px] items-center text-[15px] text-body transition-colors hover:text-lime">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[14px] text-quiet">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
      <div aria-hidden="true" className="container-x mt-10">
        <Wordmark id="footbig" flat="#1A1E1B" className="-mb-[13%] w-full" />
      </div>
    </footer>
  );
}
