"use client";

import { useCallback, useState } from "react";
import Film from "./Film";

type Step = { title: string; at: number; text: string };

// The steps light up at the moment the capsule passes each gate in the film.
export default function ProcessFilm({ steps }: { steps: Step[] }) {
  const [now, setNow] = useState(-1);
  const onProgress = useCallback(
    (p: number) => {
      let n = -1;
      steps.forEach((s, i) => p >= s.at - 0.02 && (n = i));
      setNow(n);
    },
    [steps]
  );
  return (
    <div>
      <Film name="process" alt="A glowing capsule travels along a track through five gates" melt controlsClass="bottom-5 right-5" onProgress={onProgress} sizes="(min-width: 1320px) 1100px, 100vw" className="film-melt-wide -mx-5 aspect-[7/5] sm:-mx-8 lg:mx-auto lg:aspect-[2/1] lg:max-w-[1100px]" />
      <ol className="mt-2 grid lg:mt-0 lg:grid-cols-5 lg:gap-5">
        {steps.map((s, i) => {
          const on = i <= now;
          return (
            <li key={s.title} className="relative border-l border-line pb-8 pl-7 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-7">
              <span
                aria-hidden="true"
                className={`absolute -left-[7px] top-1.5 h-[13px] w-[13px] rounded-full border-2 transition-colors duration-300 lg:-top-[7px] lg:left-0 ${on ? "border-lime bg-lime" : "border-white/40 bg-ink-deep"}`}
              />
              <h3 className={`title-sm transition-colors duration-300 ${i === now ? "text-lime" : ""}`}>{s.title}</h3>
              <p className="mt-2 max-w-[420px] leading-7 text-body">{s.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
