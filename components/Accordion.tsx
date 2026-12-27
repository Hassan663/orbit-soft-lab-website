import Plus from "lucide-react/dist/esm/icons/plus";
import type { QA } from "@/data/site";

// Native <details>: works without JavaScript and with the keyboard.
export default function Accordion({ items, name }: { items: QA[]; name: string }) {
  return (
    <div>
      {items.map((f, i) => (
        <details key={f.q} name={name} open={i === 0} className="group/q border-t border-line last:border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-heading text-[18px] font-semibold leading-snug tracking-[-0.015em] transition-colors hover:text-lime sm:text-[20px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus size={22} className="shrink-0 text-lime transition-transform duration-300 group-open/q:rotate-45" />
          </summary>
          <p className="animate-fade-up max-w-[640px] pb-7 text-[17px] leading-7 text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
