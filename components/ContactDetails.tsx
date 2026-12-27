import { SHOW_PLACEHOLDERS, contactDetails } from "@/data/site";

// Real details show everywhere. Missing ones show on previews only, clearly marked.
export default function ContactDetails() {
  const list = contactDetails.filter((d) => d.value || SHOW_PLACEHOLDERS);
  if (!list.length) return null;
  return (
    <dl className="border-t border-line">
      {list.map((d) => (
        <div key={d.label} className="border-b border-line py-5">
          <dt className="flex items-center gap-3 text-[15px] text-quiet">
            {d.label} {!d.value && <span className="placeholder-tag">Placeholder</span>}
          </dt>
          <dd className="mt-1.5 text-[18px] font-medium leading-7">
            {d.value ? d.href ? <a href={d.href} className="hover:text-lime">{d.value}</a> : d.value : <span className="font-normal text-body">{d.hint}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
