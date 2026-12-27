"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Film from "./Film";
import { serviceIcons } from "./icons";
import type { IconName } from "@/data/site";

type Item = { slug: string; title: string; short: string; film: string; icon: IconName };
const STEP = 60;

// Six services on one orbit. Choosing a service turns the ring until its planet faces the list,
// and the film inside changes. It moves on by itself until someone picks one.
export default function ServiceDial({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const [turn, setTurn] = useState(0);
  const [auto, setAuto] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const seen = useRef(false);

  const go = useCallback(
    (n: number) => {
      setI((cur) => {
        let d = n - cur;
        if (d > items.length / 2) d -= items.length;
        if (d < -items.length / 2) d += items.length;
        if (d) setTurn((t) => t - d * STEP);
        return n;
      });
    },
    [items.length]
  );
  const pick = (n: number) => {
    setAuto(false);
    go(n);
  };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const io = new IntersectionObserver(([e]) => (seen.current = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => seen.current && go((i + 1) % items.length), 6500);
    return () => clearInterval(t);
  }, [auto, i, go, items.length]);

  return (
    <div ref={box} className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-6">
      <div className="relative mx-auto aspect-square w-full max-w-[640px] lg:order-2">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="50" cy="50" r="43.5" fill="none" stroke="#B2EC36" strokeOpacity=".5" strokeWidth=".28" />
          <circle cx="50" cy="50" r="49" fill="none" stroke="#72CD32" strokeOpacity=".22" strokeWidth=".2" />
        </svg>
        <div className="absolute inset-[13%] overflow-hidden rounded-full bg-ink-deep">
          {items.map((s, n) => (
            <div key={s.slug} className={`absolute inset-0 transition-[opacity,scale] duration-700 ${n === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} aria-hidden={n !== i}>
              <Film name={s.film} alt="" active={n === i} controls="none" sizes="(min-width: 1024px) 480px, 80vw" className="h-full w-full" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 transition-[rotate] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ rotate: `${turn}deg` }}>
          {items.map((s, n) => {
            const Icon = serviceIcons[s.icon];
            const a = ((180 + n * STEP) * Math.PI) / 180;
            const on = n === i;
            return (
              <button
                key={s.slug}
                type="button"
                onClick={() => pick(n)}
                aria-label={s.title}
                aria-pressed={on}
                className={`absolute flex h-[clamp(44px,12%,68px)] w-[clamp(44px,12%,68px)] items-center justify-center rounded-full border transition-[background-color,color,border-color,scale,rotate] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  on ? "scale-110 border-lime bg-lime text-ink-deep" : "border-white/20 bg-ink text-white hover:border-lime hover:text-lime"
                }`}
                style={{ left: `${(50 + 43.5 * Math.cos(a)).toFixed(3)}%`, top: `${(50 + 43.5 * Math.sin(a)).toFixed(3)}%`, translate: "-50% -50%", rotate: `${-turn}deg` }}
              >
                <Icon size={22} strokeWidth={1.8} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:order-1 lg:pr-8">
        <ul>
          {items.map((s, n) => {
            const on = n === i;
            return (
              <li key={s.slug} className="border-t border-line last:border-b">
                <h3>
                  <button
                    type="button"
                    onClick={() => pick(n)}
                    aria-expanded={on}
                    aria-controls={`dial-${s.slug}`}
                    className={`w-full py-4 text-left font-heading text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold tracking-[-0.03em] transition-colors duration-300 ${on ? "text-lime" : "text-white/60 hover:text-white"}`}
                  >
                    {s.title}
                  </button>
                </h3>
                <div id={`dial-${s.slug}`} className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-[460px] text-[17px] leading-7 text-body">{s.short}</p>
                    <Link href={`/services/${s.slug}`} className="link-arrow mb-6 mt-4 min-h-[32px]" aria-label={`See what ${s.title} includes`}>
                      See what is included <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
