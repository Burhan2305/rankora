"use client";

import { Bookmark, BookmarkCheck, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { publications } from "@/lib/content";
import { useStored } from "@/lib/store";
import { Button, cn, DemoNote } from "./ui";

const industries = ["All industries", ...Array.from(new Set(publications.map((p) => p.industry)))];
const standards = ["Any editorial check", ...Array.from(new Set(publications.map((p) => p.standard)))];
const NONE: string[] = [];

export function Explorer() {
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState(industries[0]);
  const [standard, setStandard] = useState(standards[0]);
  const [only, setOnly] = useState(false);
  const [open, setOpen] = useState<string>(publications[0].name);
  const [saved, setSaved] = useStored<string[]>("shortlist", NONE);

  const list = publications.filter(
    (p) =>
      (industry === industries[0] || p.industry === industry) &&
      (standard === standards[0] || p.standard === standard) &&
      (!only || saved.includes(p.name)) &&
      `${p.name} ${p.audience} ${p.category}`.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const current = list.find((p) => p.name === open) ?? list[0];
  const toggle = (n: string) => setSaved(saved.includes(n) ? saved.filter((s) => s !== n) : [...saved, n]);
  const reset = () => {
    setQ("");
    setIndustry(industries[0]);
    setStandard(standards[0]);
    setOnly(false);
  };

  return (
    <div className="mt-12">
      <DemoNote>Fictional demo data. These publications do not exist and RANKORA claims no publisher partnerships.</DemoNote>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
        <label className="relative block">
          <span className="sr-only">Search publications</span>
          <Search aria-hidden className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate" />
          <input className="field pl-10" type="search" placeholder="Search name, audience or topic" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <select aria-label="Industry" className="field" value={industry} onChange={(e) => setIndustry(e.target.value)}>
          {industries.map((i) => <option key={i}>{i}</option>)}
        </select>
        <select aria-label="Editorial check" className="field" value={standard} onChange={(e) => setStandard(e.target.value)}>
          {standards.map((i) => <option key={i}>{i}</option>)}
        </select>
        <button type="button" aria-pressed={only} onClick={() => setOnly(!only)} className={cn("min-h-12 rounded-[4px] border border-navy px-4 font-semibold", only && "bg-navy text-white")}>
          Shortlist ({saved.length})
        </button>
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-slate-ink">{list.length} of {publications.length} sample publications</p>

      {!current ? (
        <div className="sheet mt-3 p-10 text-center">
          <p className="font-bold">{only && !saved.length ? "Your shortlist is empty." : "No sample publications match."}</p>
          <button type="button" onClick={reset} className="mt-3 font-semibold text-rust underline underline-offset-4">Clear filters</button>
        </div>
      ) : (
        <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <ul className="sheet max-h-[31rem] divide-y divide-line overflow-y-auto">
            {list.map((p) => (
              <li key={p.name}>
                <button type="button" aria-pressed={current.name === p.name} onClick={() => setOpen(p.name)} className={cn("flex w-full items-center justify-between gap-4 px-5 py-4 text-left", current.name === p.name ? "bg-peach" : "hover:bg-cream")}>
                  <span>
                    <span className="block font-bold">{p.name}</span>
                    <span className="block text-sm text-slate-ink">{p.audience}</span>
                  </span>
                  <span className="flex items-center gap-2 text-sm">
                    {saved.includes(p.name) && <BookmarkCheck aria-label="Shortlisted" className="size-4 text-rust" />}
                    {p.industry}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <article aria-live="polite" className="sheet p-6 shadow-sheet sm:p-8">
            <p className="inline-block bg-peach px-2 py-0.5 text-xs font-semibold">Fictional sample</p>
            <h3 className="h-m mt-3">{current.name}</h3>
            <dl className="mt-5 border-t border-line">
              {[["Industry", current.industry], ["Estimated audience", current.audience], ["Content category", current.category], ["Editorial requirements", current.rules], ["Editorial check", current.standard], ["Sample placement", current.sample]].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[11rem_1fr]">
                  <dt className="text-sm text-slate-ink">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => toggle(current.name)} className="inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-navy px-5 font-semibold hover:bg-navy hover:text-white">
                {saved.includes(current.name) ? <BookmarkCheck aria-hidden className="size-4" /> : <Bookmark aria-hidden className="size-4" />}
                {saved.includes(current.name) ? "Remove from shortlist" : "Add to shortlist"}
              </button>
              <Button href="/contact?service=Guest+Posting">Ask about guest posting</Button>
            </div>
          </article>
        </div>
      )}
      {saved.length > 0 && (
        <p className="mt-4 text-sm text-slate-ink">
          Shortlist saved in this browser. <Link href="/contact?service=Guest+Posting" className="font-semibold text-rust underline underline-offset-4">Include it in an inquiry</Link>
        </p>
      )}
    </div>
  );
}
