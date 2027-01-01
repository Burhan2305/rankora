"use client";

import { useState } from "react";
import { baseKeywords, type Keyword, monthly } from "@/lib/seo";
import { useStored } from "@/lib/store";
import { cn, CountUp, DemoNote } from "../ui";
import { Acquisition, Distribution, Movement, Panel, Traffic, Visibility } from "./Charts";
import { Keywords } from "./Keywords";
import { Backlinks, SiteAudit } from "./Monitor";

const tabs = ["Overview", "Keywords", "Backlinks", "Website audit"] as const;
const NONE: Keyword[] = [];

export function Dashboard() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");
  const [range, setRange] = useState(12);
  const [added, setAdded] = useStored<Keyword[]>("keywords", NONE);
  const keywords = [...added, ...baseKeywords];
  const data = monthly.slice(-range);
  const first = data[0];
  const last = data.at(-1)!;
  const total = data.reduce((n, r) => n + r.sessions, 0);
  const lead = (data.length > 1 ? (last.sessions / first.sessions - 1) * 100 : 0).toFixed(1);

  // [label, value, change since the start of the range, true when a fall is good, decimals]
  const metrics: [string, number, number, boolean, number][] = [
    ["Organic Sessions", total, 0, false, 0],
    ["Total Keywords", last.keywords + added.length, last.keywords - first.keywords, false, 0],
    ["Referring Domains", last.domains, last.domains - first.domains, false, 0],
    ["Backlinks", last.backlinks, last.backlinks - first.backlinks, false, 0],
    ["Average Position", last.position, last.position - first.position, true, 1],
    ["Indexed Pages", last.indexed, last.indexed - first.indexed, false, 0],
  ];

  return (
    <div className="wrap py-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="display text-4xl sm:text-5xl">SEO reporting dashboard</h1>
          <p className="mt-2 text-slate-ink">yourstore.example, a fictional homeware store</p>
        </div>
        <div role="group" aria-label="Date range" className="flex rounded-[4px] border border-navy p-1">
          {[3, 6, 12].map((m) => (
            <button key={m} type="button" aria-pressed={range === m} onClick={() => setRange(m)} className={cn("rounded-[3px] px-3.5 py-2 text-sm font-semibold", range === m && "bg-navy text-white")}>{m} months</button>
          ))}
        </div>
      </div>
      <div className="mt-5 rounded-[4px] bg-peach px-4 py-3">
        <DemoNote>Demonstration data only. This dashboard is not connected to Google, any search engine or any analytics account.</DemoNote>
      </div>

      <div role="tablist" aria-label="Dashboard sections" className="mt-6 flex gap-1 overflow-x-auto border-b border-navy">
        {tabs.map((t) => (
          <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("shrink-0 rounded-t-[4px] px-5 py-3 font-semibold", tab === t ? "bg-navy text-white" : "hover:bg-peach")}>{t}</button>
        ))}
      </div>

      <div role="tabpanel" aria-label={tab} key={tab} className="page-in mt-6 grid grid-cols-1 gap-5">
        {tab === "Overview" && (
          <>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border border-line bg-line md:grid-cols-3 xl:grid-cols-6">
              {metrics.map(([label, v, delta, lower, dec], i) => (
                <div key={label} className="bg-white p-4 transition-colors hover:bg-peach">
                  <dt className="text-sm text-slate-ink">{label}</dt>
                  <dd className="mt-1 text-3xl font-extrabold tracking-tight"><CountUp to={v} decimals={dec} /></dd>
                  <dd className={cn("text-xs font-semibold", (lower ? delta <= 0 : delta >= 0) ? "text-good" : "text-rust")}>
                    {i === 0 ? `Latest month ${Number(lead) >= 0 ? "+" : ""}${lead}% vs first` : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta).toFixed(dec)} in ${range} months`}
                  </dd>
                </div>
              ))}
            </dl>
            <Panel title="Organic traffic trend" note={`Monthly organic sessions, last ${range} months`}><Traffic data={data} /></Panel>
            <div className="grid gap-5 lg:grid-cols-2">
              <Panel title="Keyword ranking distribution" note={`Keywords by position band, ${last.month}`}><Distribution row={last} /></Panel>
              <Panel title="Backlink acquisition" note="Lost links in orange, gained links beside them"><Acquisition data={data} /></Panel>
              <Panel title="Search visibility" note="Share of tracked demand the site appears for"><Visibility data={data} /></Panel>
              <Panel title="Keyword position changes" note="Largest moves since the previous check. Green is up."><Movement keywords={keywords} /></Panel>
            </div>
          </>
        )}
        {tab === "Keywords" && (
          <>
            <Keywords all={keywords} onAdd={(k) => setAdded([k, ...added])} onRemove={(n) => setAdded(added.filter((k) => k.keyword !== n))} />
            <Panel title="Keyword position changes" note="Largest moves since the previous check. Green is up."><Movement keywords={keywords} /></Panel>
          </>
        )}
        {tab === "Backlinks" && (
          <>
            <Panel title="Backlink acquisition" note={`Gained (navy) and lost (orange), last ${range} months`}><Acquisition data={data} /></Panel>
            <Backlinks />
          </>
        )}
        {tab === "Website audit" && <SiteAudit />}
      </div>
    </div>
  );
}
