"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { industries } from "@/lib/content";
import { Button, cn } from "./ui";

export function IndustryExplorer() {
  const [on, setOn] = useState(0);
  const i = industries[on];
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <ul className="grid grid-cols-2 self-start border-t border-navy lg:grid-cols-1">
        {industries.map((x, n) => (
          <li key={x.name} className="border-b border-line">
            <button type="button" aria-pressed={on === n} onClick={() => setOn(n)} className={cn("h-full w-full px-2 py-3 text-left font-bold tracking-tight transition-[padding,background-color] duration-300 lg:py-4 lg:text-3xl", on === n ? "bg-navy px-4 text-white" : "hover:bg-peach")}>
              {x.name}
            </button>
          </li>
        ))}
      </ul>
      <article key={on} aria-live="polite" className="page-in sheet self-start p-6 shadow-sheet sm:p-9 lg:sticky lg:top-28">
        <h2 className="h-m">{i.name} SEO</h2>
        <p className="serif mt-4 text-2xl leading-snug">{i.how}</p>
        <h3 className="mt-8 text-sm text-slate-ink">Sample searches</h3>
        <ul className="mt-2 space-y-2">
          {i.queries.map((q) => <li key={q} className="flex items-center gap-3 rounded-full border border-line px-4 py-2.5"><Search aria-hidden className="size-4 text-rust" />{q}</li>)}
        </ul>
        <h3 className="mt-7 text-sm text-slate-ink">Where we would focus</h3>
        <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
          {i.focus.map((f) => <li key={f} className="border-b border-line py-2.5 font-semibold">{f}</li>)}
        </ul>
        <p className="mt-6 border-l-4 border-orange bg-peach p-4"><b>Watch for: </b>{i.watch}</p>
        <div className="mt-7"><Button href="/contact?service=SEO+Strategy">Talk about {i.name.toLowerCase().replace("saas", "SaaS")}</Button></div>
      </article>
    </div>
  );
}
