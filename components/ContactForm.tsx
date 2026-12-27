"use client";

import { useRef, useState } from "react";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import CheckIcon from "lucide-react/dist/esm/icons/circle-check";
import Loader from "lucide-react/dist/esm/icons/loader-circle";
import { check, type ContactErrors, type ContactFields } from "@/lib/contact";

const empty: ContactFields = { name: "", email: "", company: "", service: "", budget: "", message: "", website: "" };
const input = "mt-2 w-full rounded-[16px] border bg-ink px-4 text-[17px] text-white outline-none transition-colors placeholder:text-white/40 focus:border-lime focus-visible:outline-none";

export default function ContactForm({ services, budgets }: { services: string[]; budgets: string[] }) {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [note, setNote] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const bind = (k: keyof ContactFields) => ({
    id: k,
    name: k,
    value: f[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setF((o) => ({ ...o, [k]: e.target.value }));
      if (errors[k]) setErrors((o) => ({ ...o, [k]: undefined }));
    },
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
    className: `${input} ${errors[k] ? "border-[#FF8A7A]" : "border-white/15 hover:border-white/30"}`,
  });
  const err = (k: keyof ContactFields) =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-2 text-[15px] text-[#FF9C8E]">
        {errors[k]}
      </p>
    );
  const showErrors = (e: ContactErrors) => {
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) form.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const found = check(f);
    setNote("");
    if (Object.keys(found).length) return showErrors(found);
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data: { success?: boolean; message?: string; errors?: ContactErrors } = await res.json();
      if (res.ok && data.success) {
        setState("sent");
        return;
      }
      if (data.errors) showErrors(data.errors);
      setNote(data.message ?? "Your message was not sent. Please try again.");
      setState("failed");
    } catch {
      setNote("Your message was not sent. Check your connection and try again.");
      setState("failed");
    }
  }

  if (state === "sent")
    return (
      <div className="rounded-[32px] border border-lime/40 bg-ink-card p-8 sm:p-12" role="status">
        <CheckIcon size={44} className="text-lime" strokeWidth={1.6} />
        <h2 className="title-lg mt-6">Your message is on its way</h2>
        <p className="lead mt-4">Thank you, {f.name.trim().split(" ")[0]}. We will reply to {f.email.trim()}.</p>
        <button type="button" className="btn btn-outline mt-8" onClick={() => (setF(empty), setState("idle"))}>
          Send another message
        </button>
      </div>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate className="rounded-[32px] border border-line bg-ink-card p-6 sm:p-10">
      <h2 className="font-heading text-[26px] font-semibold tracking-[-0.03em]">Tell us about your project</h2>
      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium">Your name</label>
          <input {...bind("name")} autoComplete="name" className={`${bind("name").className} h-14`} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="font-medium">Email</label>
          <input {...bind("email")} type="email" inputMode="email" autoComplete="email" className={`${bind("email").className} h-14`} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="company" className="font-medium">Company <span className="font-normal text-quiet">(optional)</span></label>
          <input {...bind("company")} autoComplete="organization" className={`${bind("company").className} h-14`} />
        </div>
        <div>
          <label htmlFor="service" className="font-medium">What do you need?</label>
          <div className="relative">
            <select {...bind("service")} className={`${bind("service").className} h-14 appearance-none pr-12`}>
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <ChevronDown size={20} className="pointer-events-none absolute bottom-[18px] right-4 text-lime" aria-hidden="true" />
          </div>
          {err("service")}
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="font-medium">Budget <span className="font-normal text-quiet">(optional)</span></legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {budgets.map((b) => (
              <label key={b} className="cursor-pointer">
                <input type="radio" name="budget" value={b} checked={f.budget === b} onChange={() => setF((o) => ({ ...o, budget: b }))} className="peer sr-only" />
                <span className="flex h-11 items-center rounded-full border border-white/20 px-4 text-[15px] transition-colors hover:border-lime peer-checked:border-lime peer-checked:bg-lime peer-checked:font-medium peer-checked:text-ink-deep peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-lime">{b}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="font-medium">Your project</label>
          <textarea {...bind("message")} rows={5} placeholder="What should it do, and who is it for?" className={`${bind("message").className} resize-y py-4 leading-7`} />
          {err("message")}
        </div>
        {/* left empty by people, filled in by bots */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF((o) => ({ ...o, website: e.target.value }))} />
        </div>
      </div>
      <button type="submit" disabled={state === "sending"} className="btn btn-primary mt-8 w-full disabled:opacity-70 sm:w-auto">
        {state === "sending" ? <>Sending <Loader size={19} className="animate-spin" /></> : <>Send message <ArrowRight size={19} /></>}
      </button>
      <p role="alert" className={note ? "mt-5 text-[16px] leading-7 text-[#FF9C8E]" : ""}>{note}</p>
    </form>
  );
}
