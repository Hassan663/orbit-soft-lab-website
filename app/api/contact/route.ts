import { NextResponse } from "next/server";
import { check, type ContactFields } from "@/lib/contact";

/**
 * Sends the contact form by email through Resend (https://resend.com).
 * Set these in Vercel, Project Settings, Environment Variables:
 *   RESEND_API_KEY  the mail sending key
 *   CONTACT_TO      the inbox that receives messages
 *   CONTACT_FROM    a sender on your verified domain, for example "Orbit SoftLab <website@your-domain>"
 * Until all three are set the form tells visitors that the message was not sent.
 */
const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const line = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return NextResponse.json({ success: false, message: "Your message was not sent. Please try again." }, { status: 400 });
  }
  const f: ContactFields = {
    name: line(str(body.name, 120)),
    email: line(str(body.email, 200)),
    company: line(str(body.company, 160)),
    service: line(str(body.service, 120)),
    budget: line(str(body.budget, 60)),
    message: str(body.message, 5001),
    website: str(body.website, 200),
  };
  const errors = check(f);
  if (Object.keys(errors).length) return NextResponse.json({ success: false, message: "Please check the marked fields.", errors }, { status: 422 });
  if (f.website) return NextResponse.json({ success: true }); // a bot filled in the hidden field

  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env;
  if (!key || !to || !from) {
    return NextResponse.json(
      { success: false, message: "This form is not connected to our inbox yet, so your message was not sent." },
      { status: 503 }
    );
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: f.email,
        subject: `Website message from ${f.name}: ${f.service}`,
        text: `Name: ${f.name}\nEmail: ${f.email}\nCompany: ${f.company || "Not given"}\nService: ${f.service}\nBudget: ${f.budget || "Not given"}\n\n${f.message.trim()}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`mail service answered ${res.status}`);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("contact form:", e instanceof Error ? e.message : e);
    return NextResponse.json({ success: false, message: "Your message was not sent because our mail service did not answer. Please try again in a moment." }, { status: 502 });
  }
}
