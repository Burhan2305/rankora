"use client";

import { Printer } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { industries } from "@/lib/content";
import { advice, simulate } from "@/lib/seo";
import { useStored } from "@/lib/store";
import { emailOk, parseSite } from "@/lib/validate";
import { Button, cn, CountUp, DemoNote, Field, invalid } from "./ui";

const objectives = ["More qualified organic traffic", "Better local visibility", "Recover from a traffic drop", "Build authority and links", "Support a new website or redesign"];
const empty = { url: "", name: "", email: "", industry: "", objective: "" };
type Form = typeof empty;
const stages = ["Checking your details", "Simulating a technical review", "Simulating on-page and content review", "Simulating a link profile review", "Preparing the demo report"];

export function AuditForm() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [step, setStep] = useState(-1);
  const [report, setReport] = useStored<Form | null>("audit-report", null);

  useEffect(() => {
    if (step < 0) return;
    const id = setTimeout(() => {
      if (step < stages.length - 1) return setStep(step + 1);
      setReport(form);
      setStep(-1);
      document.getElementById("audit-tool")?.scrollIntoView({ block: "start" });
    }, 550);
    return () => clearTimeout(id);
  }, [step, form, setReport]);

  const set = (k: keyof Form) => (e: { target: { value: string } }) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: undefined });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const site = parseSite(form.url);
    const next: Partial<Form> = {
      url: site ? undefined : "Enter a website address such as yourbusiness.com.",
      name: form.name.trim().length >= 2 ? undefined : "Enter your name.",
      email: emailOk(form.email) ? undefined : "Enter a valid email address, such as you@company.com.",
      industry: form.industry ? undefined : "Choose an industry.",
      objective: form.objective ? undefined : "Choose your main objective.",
    };
    setErrors(next);
    const bad = (Object.keys(next) as (keyof Form)[]).find((k) => next[k]);
    if (bad) return document.getElementById(bad)?.focus();
    setForm({ ...form, url: site! });
    setStep(0);
  };

  if (step >= 0)
    return (
      <div role="status" className="sheet p-8 shadow-sheet sm:p-12">
        <p className="h-m">{stages[step]}…</p>
        <div className="mt-6 h-3 bg-line"><div className="h-full bg-orange transition-[width] duration-500" style={{ width: `${((step + 1) / stages.length) * 100}%` }} /></div>
        <p className="mt-4 text-sm text-slate-ink">This is a simulation. Your website is not being visited.</p>
      </div>
    );

  if (report) {
    const scores = simulate(report.url, report.objective);
    const overall = Math.round(scores.reduce((n, s) => n + s.score, 0) / scores.length);
    const ordered = [...scores].sort((a, b) => a.score - b.score);
    return (
      <div className="page-in sheet shadow-sheet">
        <div className="grid gap-6 rounded-t-[5px] bg-navy p-6 text-white sm:grid-cols-[1fr_auto] sm:p-8">
          <div className="min-w-0">
            <p className="inline-block bg-orange px-2 py-0.5 text-xs font-bold text-navy">Simulated demonstration report</p>
            <h2 className="h-m mt-3 break-words">{report.url}</h2>
            <p className="mt-2 text-mist">Prepared for {report.name}. {report.industry}. Objective: {report.objective.toLowerCase()}.</p>
          </div>
          <p className="text-center"><span className="display block text-7xl text-orange"><CountUp to={overall} /></span><span className="text-sm text-mist">overall, out of 100</span></p>
        </div>
        <div className="p-6 sm:p-8">
          <div className="rounded-[4px] bg-peach p-4"><DemoNote>These scores are generated from the text you typed to show how a report could look. This is not a live or third-party SEO audit and says nothing about your real website.</DemoNote></div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {scores.map((s) => (
              <li key={s.key} className="border border-line p-4">
                <p className="flex items-baseline justify-between gap-3"><span className="font-bold">{s.label} score</span><span className="text-3xl font-extrabold"><CountUp to={s.score} /></span></p>
                <div className="mt-2 h-2 bg-line"><div className={cn("bar-grow h-full", s.score < 65 ? "bg-orange" : "bg-navy")} style={{ width: `${s.score}%` }} /></div>
                <p className="mt-2 text-sm text-slate-ink">{s.score < 65 ? "Needs attention" : s.score < 80 ? "Room to improve" : "In good shape"}</p>
              </li>
            ))}
          </ul>
          <h3 className="h-m mt-10">Improvement recommendations</h3>
          <ol className="mt-4 border-t border-navy">
            {ordered.map((s) => (
              <li key={s.key} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <span className="font-bold">{s.label}</span>
                <ul className="list-disc space-y-1 pl-5">
                  {(s.score < 80 ? advice[s.key].weak : [advice[s.key].strong]).map((a) => <li key={a}>{a}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <div className="no-print mt-8 flex flex-wrap gap-3">
            <Button href="/contact?service=SEO+Strategy">Discuss these areas</Button>
            <button type="button" onClick={() => window.print()} className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-navy px-5 font-semibold hover:bg-navy hover:text-white"><Printer aria-hidden className="size-4" /> Print report</button>
            <button type="button" onClick={() => { setReport(null); setForm(empty); }} className="min-h-12 px-3 font-semibold text-rust underline underline-offset-4">Audit another address</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="sheet grid gap-5 p-6 shadow-sheet sm:grid-cols-2 sm:p-8">
      <Field className="sm:col-span-2" id="url" label="Website URL" error={errors.url}>
        <input {...invalid("url", errors.url)} className="field" placeholder="yourbusiness.com" inputMode="url" autoComplete="url" value={form.url} onChange={set("url")} />
      </Field>
      <Field id="name" label="Name" error={errors.name}>
        <input {...invalid("name", errors.name)} className="field" autoComplete="name" value={form.name} onChange={set("name")} />
      </Field>
      <Field id="email" label="Business email" error={errors.email}>
        <input {...invalid("email", errors.email)} type="email" className="field" autoComplete="email" value={form.email} onChange={set("email")} />
      </Field>
      <Field id="industry" label="Industry" error={errors.industry}>
        <select {...invalid("industry", errors.industry)} className="field" value={form.industry} onChange={set("industry")}>
          <option value="">Choose one</option>
          {[...industries.map((i) => i.name), "Other"].map((i) => <option key={i}>{i}</option>)}
        </select>
      </Field>
      <Field id="objective" label="Main SEO objective" error={errors.objective}>
        <select {...invalid("objective", errors.objective)} className="field" value={form.objective} onChange={set("objective")}>
          <option value="">Choose one</option>
          {objectives.map((i) => <option key={i}>{i}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full">Run the demo audit</Button>
        <p className="mt-3 text-sm text-slate-ink">Simulated report. Nothing you type is sent anywhere; it stays in this browser.</p>
      </div>
    </form>
  );
}
