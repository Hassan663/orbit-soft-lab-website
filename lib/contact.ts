export type ContactFields = { name: string; email: string; company: string; service: string; budget: string; message: string; website: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Used by the form and again by the server.
export function check(f: ContactFields): ContactErrors {
  const e: ContactErrors = {};
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter an email address we can reply to.";
  if (!f.service) e.service = "Choose a service. If you are not sure, pick the closest one.";
  if (f.message.trim().length < 10) e.message = "Tell us a little more, one sentence is enough.";
  if (f.message.length > 5000) e.message = "Keep it under 5,000 characters.";
  return e;
}
