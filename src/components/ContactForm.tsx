"use client";

import { CircleCheck, MessageCircle } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useStored } from "@/lib/store";
import { emailOk, parseSite } from "@/lib/validate";
import { Button, DemoNote, Field, invalid } from "./ui";

export const serviceOptions = ["SEO Strategy", "Guest Posting", "Link Building", "Technical SEO", "Full SEO Management"];
const budgets = ["Under PKR 100,000", "PKR 100,000 to 250,000", "PKR 250,000 to 500,000", "Over PKR 500,000", "Not sure yet"];
/** BURHAN has no public WhatsApp number configured yet. Set this variable to send chats straight to one. */
const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
const NONE: string[] = [];

type Form = { name: string; email: string; company: string; website: string; service: string; budget: string; details: string };

export function ContactForm({ service }: { service: string }) {
  const [shortlist] = useStored<string[]>("shortlist", NONE);
  const empty: Form = { name: "", email: "", company: "", website: "", service: serviceOptions.includes(service) ? service : "", budget: "", details: "" };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [state, setState] = useState<"edit" | "saving" | "done">("edit");
  const [, setInquiry] = useStored<Form | null>("inquiry", null);

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Form> = {
      name: form.name.trim().length >= 2 ? undefined : "Enter your name.",
      email: emailOk(form.email) ? undefined : "Enter a valid email address, such as you@company.com.",
      company: form.company.trim() ? undefined : "Enter your company or business name.",
      website: !form.website.trim() || parseSite(form.website) ? undefined : "Check the address, for example yourbusiness.com.",
      service: form.service ? undefined : "Choose the service you need.",
      budget: form.budget ? undefined : "Choose a budget range, or “Not sure yet”.",
      details: form.details.trim().length >= 20 ? undefined : "Tell us a little more, at least 20 characters.",
    };
    setErrors(next);
    const bad = (Object.keys(next) as (keyof Form)[]).find((k) => next[k]);
    if (bad) return document.getElementById(bad)?.focus();
    setState("saving");
    setTimeout(() => {
      setInquiry(form);
      setState("done");
    }, 700);
  };

  const message = [
    "Hello, I'd like to ask about SEO services.",
    form.name && `Name: ${form.name}`,
    form.company && `Company: ${form.company}`,
    form.service && `Service: ${form.service}`,
    form.budget && `Monthly budget: ${form.budget}`,
    form.details && `Details: ${form.details}`,
    form.service === "Guest Posting" && shortlist.length > 0 && `Sample shortlist: ${shortlist.join(", ")}`,
  ].filter(Boolean).join("\n");

  const whatsapp = (
    <div>
      <a href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2.5 rounded-[4px] border border-navy px-5 font-semibold hover:bg-navy hover:text-white">
        <MessageCircle aria-hidden className="size-5" /> Continue on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
      </a>
      {!number && <p className="mt-2 text-sm text-slate-ink">No studio number is configured in this demo, so WhatsApp opens with your message drafted and you choose the recipient.</p>}
    </div>
  );

  if (state === "done")
    return (
      <div role="status" className="page-in sheet p-7 shadow-sheet sm:p-10">
        <CircleCheck aria-hidden className="size-12 text-good" />
        <h2 className="h-m mt-4">Inquiry recorded in this demo</h2>
        <p className="mt-2 text-slate-ink">Thank you, {form.name.trim()}. This is a portfolio concept, so nothing was emailed or sent. A copy is saved in your browser.</p>
        <dl className="mt-6 border-t border-line">
          {[["Company", form.company], ["Email", form.email], ["Service", form.service], ["Monthly budget", form.budget], ["Details", form.details]].map(([k, v]) => (
            <div key={k} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[10rem_1fr]"><dt className="text-sm text-slate-ink">{k}</dt><dd className="break-words whitespace-pre-wrap">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap items-start gap-4">
          {whatsapp}
          <button type="button" onClick={() => { setForm(empty); setState("edit"); }} className="min-h-12 px-2 font-semibold text-rust underline underline-offset-4">Write another inquiry</button>
        </div>
      </div>
    );

  const input = (k: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <Field id={k} label={label} hint={hint} error={errors[k]}>
      <input {...invalid(k, errors[k])} {...props} className="field" value={form[k]} onChange={set(k)} />
    </Field>
  );
  const select = (k: keyof Form, label: string, options: string[]) => (
    <Field id={k} label={label} error={errors[k]}>
      <select {...invalid(k, errors[k])} className="field" value={form[k]} onChange={set(k)}>
        <option value="">Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate className="sheet grid gap-5 p-6 shadow-sheet sm:grid-cols-2 sm:p-8">
      {input("name", "Name", { autoComplete: "name" })}
      {input("email", "Email", { type: "email", autoComplete: "email" })}
      {input("company", "Company", { autoComplete: "organization" })}
      {input("website", "Website", { placeholder: "yourbusiness.com", inputMode: "url" }, "(optional)")}
      {select("service", "Service required", serviceOptions)}
      {select("budget", "Monthly budget range", budgets)}
      <Field className="sm:col-span-2" id="details" label="Project details" error={errors.details}>
        <textarea {...invalid("details", errors.details)} rows={5} maxLength={1500} className="field" placeholder="What does your business do, and what should search help with?" value={form.details} onChange={set("details")} />
      </Field>
      {form.service === "Guest Posting" && shortlist.length > 0 && (
        <p className="bg-peach p-3 text-sm sm:col-span-2">Your sample shortlist will be added to the WhatsApp draft: {shortlist.join(", ")}</p>
      )}
      <div className="flex flex-wrap items-start gap-4 sm:col-span-2">
        <Button type="submit" disabled={state === "saving"}>{state === "saving" ? "Saving…" : "Send inquiry (demo)"}</Button>
        {whatsapp}
      </div>
      <div className="sm:col-span-2"><DemoNote>Demo form: it validates and saves in your browser. No message is delivered.</DemoNote></div>
    </form>
  );
}
