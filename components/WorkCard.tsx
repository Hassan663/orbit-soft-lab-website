import Image from "next/image";
import Link from "next/link";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right";
import Tilt from "./motion/Tilt";
import { workCredit, type Project } from "@/data/site";

export default function WorkCard({ project: p, priority, sizes = "(min-width: 768px) 50vw, 100vw" }: { project: Project; priority?: boolean; sizes?: string }) {
  return (
    <Link href={`/work/${p.slug}`} className="group/w block">
      <Tilt className="overflow-hidden rounded-[28px] border border-line bg-ink-deep transition-colors duration-300 group-hover/w:border-lime/50">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={`/media/${p.image}.webp`} alt={`Illustration of a ${p.title.toLowerCase()}`} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-700 ease-out group-hover/w:scale-[1.05]" />
          <span className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-lime text-ink-deep transition-transform duration-300 group-hover/w:rotate-45">
            <ArrowUpRight size={21} />
          </span>
        </div>
      </Tilt>
      <div className="px-1 pt-5">
        <h3 className="font-heading text-[23px] font-semibold tracking-[-0.025em] transition-colors group-hover/w:text-lime">{p.title}</h3>
        <p className="mt-2 max-w-[520px] leading-7 text-body">{p.line}</p>
        <p className="mt-3 text-[14px] text-quiet">
          {p.field}, {workCredit.charAt(0).toLowerCase() + workCredit.slice(1)}
        </p>
      </div>
    </Link>
  );
}
