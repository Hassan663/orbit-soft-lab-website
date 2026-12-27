"use client";

import { useState } from "react";
import WorkCard from "./WorkCard";
import { projects, workFilters, type WorkFilter } from "@/data/site";

export default function WorkGrid() {
  const [f, setF] = useState<WorkFilter>("All");
  const list = f === "All" ? projects : projects.filter((p) => p.filters.includes(f));
  return (
    <>
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
        {workFilters.map((w) => (
          <button
            key={w}
            type="button"
            aria-pressed={f === w}
            onClick={() => setF(w)}
            className={`h-11 rounded-full border px-5 text-[15px] font-medium transition-colors ${f === w ? "border-lime bg-lime text-ink-deep" : "border-white/20 text-white hover:border-lime hover:text-lime"}`}
          >
            {w}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{`${list.length} projects shown`}</p>
      <ul key={f} className="mt-10 grid gap-x-7 gap-y-14 md:grid-cols-2">
        {list.map((p, i) => (
          <li key={p.slug} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <WorkCard project={p} priority={i < 2} />
          </li>
        ))}
      </ul>
    </>
  );
}
