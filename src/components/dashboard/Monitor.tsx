"use client";

import { Check, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { auditIssues, backlinks } from "@/lib/seo";
import { useStored } from "@/lib/store";
import { cn } from "../ui";

const statuses = ["All statuses", ...Array.from(new Set(backlinks.map((b) => b.status)))];
const types = ["All link types", ...Array.from(new Set(backlinks.map((b) => b.type)))];

export function Backlinks() {
  const [status, setStatus] = useState(statuses[0]);
  const [type, setType] = useState(types[0]);
  const [q, setQ] = useState("");
  const rows = backlinks.filter((b) => (status === statuses[0] || b.status === status) && (type === types[0] || b.type === type) && `${b.domain} ${b.target} ${b.relevance}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <section className="sheet p-5">
      <h2 className="font-bold">Backlink monitor</h2>
      <p aria-live="polite" className="text-sm text-slate-ink">{rows.length} of {backlinks.length} sample links. All domains are fictional.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1.5fr_1fr_1fr]">
        <input type="search" aria-label="Search backlinks" className="field" placeholder="Search domain, page or category" value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Status" className="field" value={status} onChange={(e) => setStatus(e.target.value)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
        <select aria-label="Link type" className="field" value={type} onChange={(e) => setType(e.target.value)}>{types.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      <div className="relative mt-4 overflow-x-auto">
        <table className="w-full min-w-[42rem] text-left text-sm">
          <thead><tr className="border-b border-navy">{["Referring domain", "Link type", "Target URL", "Status", "Relevance"].map((h) => <th key={h} className="py-2.5 pr-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.domain} className="border-b border-line hover:bg-cream">
                <th scope="row" className="py-3 pr-3 text-left font-semibold">{b.domain}</th>
                <td className="pr-3">{b.type}</td>
                <td className="pr-3 text-slate-ink">{b.target}</td>
                <td className="pr-3"><span className={cn("rounded-sm px-2 py-0.5 text-xs font-semibold whitespace-nowrap", b.status === "Active" ? "bg-good/10 text-good" : b.status === "New" ? "bg-navy text-white" : "bg-peach text-rust")}>{b.status}</span></td>
                <td>{b.relevance}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="py-10 text-center">No links match these filters.</p>}
      </div>
    </section>
  );
}

const checks = ["Reading sample sitemap", "Crawling demo pages", "Checking metadata", "Testing links", "Reviewing images", "Measuring performance", "Mapping internal links"];
const NONE: string[] = [];

export function SiteAudit() {
  // -1: not running. 0..checks.length: progress through the simulated checks.
  const [step, setStep] = useState(-1);
  const [ran, setRan] = useStored("audit-ran", false);
  const [fixed, setFixed] = useStored<string[]>("audit-fixed", NONE);
  const [severity, setSeverity] = useState("All");
  const running = step >= 0;

  useEffect(() => {
    if (step < 0) return;
    const id = setTimeout(() => {
      if (step < checks.length) setStep(step + 1);
      else {
        setStep(-1);
        setRan(true);
      }
    }, 450);
    return () => clearTimeout(id);
  }, [step, setRan]);

  const open = auditIssues.filter((i) => !fixed.includes(i.id));
  const weight = { High: 7, Medium: 4, Low: 2 } as const;
  const health = 100 - open.reduce((n, i) => n + weight[i.severity], 0);
  const shown = auditIssues.filter((i) => severity === "All" || i.severity === severity);
  const groups = Array.from(new Set(shown.map((i) => i.group)));

  return (
    <section className="sheet p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-bold">Website audit</h2>
          <p className="text-sm text-slate-ink">A simulation on a fictional store. No real website is scanned.</p>
        </div>
        <button type="button" disabled={running} onClick={() => { setFixed(NONE); setStep(0); }} className="inline-flex min-h-11 items-center gap-2 rounded-[4px] bg-orange px-5 font-semibold hover:bg-navy hover:text-white disabled:opacity-60">
          {ran ? <RotateCcw aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          {running ? "Running…" : ran ? "Run again" : "Run demo audit"}
        </button>
      </div>

      {running ? (
        <div role="status" className="mt-8 pb-8">
          <div className="h-3 bg-line"><div className="h-full bg-orange transition-[width] duration-500" style={{ width: `${(step / checks.length) * 100}%` }} /></div>
          <p className="mt-3 font-semibold">{checks[Math.min(step, checks.length - 1)]}…</p>
        </div>
      ) : !ran ? (
        <p className="mt-6 border border-dashed border-mist p-10 text-center text-slate-ink">Run the demo audit to see simulated technical issues, missing metadata, broken links, alt-text gaps, performance notes and internal linking opportunities.</p>
      ) : (
        <>
          <div className="mt-6 grid gap-px bg-line sm:grid-cols-3">
            {[["Site health", `${health} / 100`], ["Open findings", String(open.length)], ["Marked as fixed", String(auditIssues.length - open.length)]].map(([k, v]) => (
              <div key={k} className="bg-navy p-4 text-white"><p className="text-sm text-mist">{k}</p><p aria-live="polite" className="text-3xl font-extrabold tabular-nums">{v}</p></div>
            ))}
          </div>
          <div role="group" aria-label="Filter by severity" className="mt-5 flex flex-wrap gap-2">
            {["All", "High", "Medium", "Low"].map((s) => (
              <button key={s} type="button" aria-pressed={severity === s} onClick={() => setSeverity(s)} className={cn("rounded-[4px] border border-navy px-3.5 py-1.5 text-sm font-semibold", severity === s && "bg-navy text-white")}>{s}</button>
            ))}
          </div>
          {groups.map((g) => (
            <div key={g} className="mt-6">
              <h3 className="border-b border-navy pb-2 font-bold">{g}</h3>
              {shown.filter((i) => i.group === g).map((i) => {
                const done = fixed.includes(i.id);
                return (
                  <details key={i.id} className="border-b border-line">
                    <summary className="flex cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 py-3">
                      <span className={cn("w-16 rounded-sm text-center text-xs font-semibold", i.severity === "High" ? "bg-orange" : i.severity === "Medium" ? "bg-peach" : "bg-line")}>{i.severity}</span>
                      <span className={cn("flex-1 font-medium", done && "text-slate-ink line-through")}>{i.title}</span>
                      <span className="text-sm text-slate-ink">{i.where}</span>
                    </summary>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                      <p className="max-w-2xl text-sm">{i.fix}</p>
                      <button type="button" aria-pressed={done} onClick={() => setFixed(done ? fixed.filter((f) => f !== i.id) : [...fixed, i.id])} className={cn("inline-flex items-center gap-1.5 rounded-[4px] border border-navy px-3 py-1.5 text-sm font-semibold", done && "bg-navy text-white")}>
                        <Check aria-hidden className="size-4" /> {done ? "Fixed" : "Mark as fixed"}
                      </button>
                    </div>
                  </details>
                );
              })}
            </div>
          ))}
        </>
      )}
    </section>
  );
}
