"use client";

import { useState } from "react";
import type { Case } from "@/lib/content";
import { Traffic } from "./dashboard/Charts";
import { cn, DemoNote } from "./ui";

const months = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"];

export function CaseDashboard({ item }: { item: Case }) {
  const [after, setAfter] = useState(true);
  return (
    <div className="sheet shadow-sheet">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-5">
        <div>
          <h2 className="font-bold">Illustrative performance dashboard</h2>
          <p className="text-sm text-slate-ink">{item.metric} over 12 invented months</p>
        </div>
        <div role="group" aria-label="Compare" className="flex rounded-[4px] border border-navy p-1">
          {[false, true].map((v) => <button key={String(v)} type="button" aria-pressed={after === v} onClick={() => setAfter(v)} className={cn("rounded-[3px] px-3.5 py-1.5 text-sm font-semibold", after === v && "bg-navy text-white")}>{v ? "Month 12" : "Month 1"}</button>)}
        </div>
      </div>
      <dl className="grid gap-px bg-line sm:grid-cols-3">
        {item.stats.map(([label, a, b]) => <div key={label} className="bg-cream p-5"><dt className="text-sm text-slate-ink">{label}</dt><dd className="mt-1 text-3xl font-extrabold tabular-nums">{after ? b : a}</dd></div>)}
      </dl>
      <div className="p-5">
        <Traffic data={item.series.map((v, i) => ({ month: months[i], sessions: v }))} height={240} name={item.metric} />
        <div className="relative mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-navy"><th className="py-2">Sample keyword</th><th>Position, {after ? "month 12" : "month 1"}</th></tr></thead>
            <tbody>{item.keywords.map(([k, a, b]) => <tr key={k} className="border-b border-line"><td className="py-2.5">{k}</td><td className="font-bold tabular-nums">{after ? b : a}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="mt-4"><DemoNote>Every figure here is invented to illustrate reporting. It is not a client result or a forecast.</DemoNote></div>
      </div>
    </div>
  );
}
