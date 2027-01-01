"use client";

import { Check, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { cn } from "./ui";

const tree = [
  { path: "/", depth: 0, state: "Indexed", note: "Homepage links to every main section." },
  { path: "/shop/", depth: 1, state: "Indexed", note: "Reachable in one click and listed in the sitemap." },
  { path: "/shop/dinnerware/", depth: 2, state: "Indexed", note: "Has its own copy and product structured data." },
  { path: "/shop/dinnerware/?colour=blue", depth: 3, state: "Duplicate", note: "A filtered copy of the page above. A canonical tag should point back." },
  { path: "/guides/", depth: 1, state: "Indexed", note: "Links onward to the categories each guide supports." },
  { path: "/guides/old-sale-2023/", depth: 2, state: "Broken", note: "Returns an error but is still linked. Redirect or remove the link." },
];

export function CrawlMap() {
  const [on, setOn] = useState(3);
  return (
    <div className="sheet p-5 shadow-sheet">
      <p className="text-sm font-semibold">Sample crawl map: select an address</p>
      <ul className="mt-3 space-y-1">
        {tree.map((t, i) => (
          <li key={t.path} style={{ paddingLeft: `${t.depth * 1}rem` }}>
            <button type="button" aria-pressed={on === i} onClick={() => setOn(i)} className={cn("flex w-full items-center justify-between gap-3 rounded-[4px] border px-3 py-2 text-left text-sm", on === i ? "border-navy bg-cream" : "border-transparent hover:bg-cream")}>
              <span className="truncate">{t.path}</span>
              <span className={cn("shrink-0 rounded-sm px-2 text-xs font-semibold", t.state === "Indexed" ? "bg-good/10 text-good" : "bg-peach text-rust")}>{t.state}</span>
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-3 min-h-[3.2em] border-t border-line pt-3 text-sm text-slate-ink">{tree[on].note}</p>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[["LCP", "2.1s", "loading"], ["INP", "160ms", "response"], ["CLS", "0.05", "stability"]].map(([k, v, s]) => (
          <div key={k} className="rounded-[4px] bg-navy py-3 text-white">
            <dt className="text-xs text-mist">{k}, {s}</dt>
            <dd className="text-xl font-extrabold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-slate-ink">Core Web Vitals shown with demo values.</p>
    </div>
  );
}

export function SnippetEditor() {
  const [title, setTitle] = useState("Ceramic Dinner Sets, Handmade in Pakistan");
  const [desc, setDesc] = useState("Browse hand-glazed ceramic dinner sets for four, six and eight, with care guidance and delivery across Pakistan.");
  const checks: [string, boolean][] = [
    ["Title is 30 to 60 characters", title.length >= 30 && title.length <= 60],
    ["Description is 70 to 160 characters", desc.length >= 70 && desc.length <= 160],
    ["Title includes “dinner set”", /dinner set/i.test(title)],
  ];
  return (
    <div className="sheet p-5 shadow-sheet">
      <p className="text-sm font-semibold">Try it: write a search result for “ceramic dinner set”</p>
      <label className="mt-4 block text-sm">
        Title <span className="text-slate-ink tabular-nums">{title.length} characters</span>
        <input className="field mt-1" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={90} />
      </label>
      <label className="mt-3 block text-sm">
        Meta description <span className="text-slate-ink tabular-nums">{desc.length} characters</span>
        <textarea className="field mt-1" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={220} />
      </label>
      <div className="mt-4 rounded-[4px] bg-cream p-4">
        <p className="text-xs text-slate-ink">yourstore.example › dinnerware</p>
        <p className="truncate text-lg font-semibold text-[#1a46a8] dark:text-[#8ab4f8]">{title || "Untitled page"}</p>
        <p className="line-clamp-2 text-sm break-words text-slate-ink">{desc || "No description provided."}</p>
      </div>
      <ul className="mt-4 space-y-1.5 text-sm">
        {checks.map(([label, ok]) => (
          <li key={label} className={cn("flex items-center gap-2", ok ? "text-good" : "text-rust")}>
            {ok ? <Check aria-hidden className="size-4" /> : <TriangleAlert aria-hidden className="size-4" />}
            {label}
            <span className="sr-only">{ok ? "passed" : "needs work"}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-slate-ink">Lengths are working guidelines. Search engines may rewrite titles and descriptions.</p>
    </div>
  );
}

const profiles = {
  "Your site": [["Relevant editorial", 34], ["Directories and listings", 28], ["Partners and suppliers", 16], ["Low relevance", 22]],
  "Competitor A": [["Relevant editorial", 58], ["Directories and listings", 18], ["Partners and suppliers", 15], ["Low relevance", 9]],
  "Competitor B": [["Relevant editorial", 41], ["Directories and listings", 33], ["Partners and suppliers", 12], ["Low relevance", 14]],
} as const;
const tones = ["bg-orange", "bg-ink", "bg-slate", "bg-mist"];

export function ProfileCompare() {
  return (
    <div className="sheet p-5 shadow-sheet">
      <p className="text-sm font-semibold">Sample link profile comparison</p>
      <div className="mt-4 space-y-5">
        {Object.entries(profiles).map(([name, parts]) => (
          <div key={name}>
            <p className="text-sm">{name}</p>
            <div role="img" aria-label={`${name}: ${parts.map(([l, v]) => `${l} ${v}%`).join(", ")}`} className="bar-grow mt-1.5 flex h-9 overflow-hidden rounded-[3px]">
              {parts.map(([l, v], i) => (
                <span key={l} title={`${l}: ${v}%`} className={tones[i]} style={{ width: `${v}%` }} />
              ))}
            </div>
            <p className="mt-1 text-xs text-slate-ink">{parts[0][1]}% relevant editorial</p>
          </div>
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs">
        {profiles["Your site"].map(([l], i) => (
          <li key={l} className="flex items-center gap-2">
            <span className={cn("size-3", tones[i])} /> {l}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-slate-ink">Demo data. The gap suggests where outreach could start, not a target to copy.</p>
    </div>
  );
}

const clusters = [
  { hub: "Dinnerware care", pages: ["Is stoneware microwave safe?", "Removing tea stains", "Dishwasher guidance", "Preventing chips"] },
  { hub: "Table settings", pages: ["Eid dinner table ideas", "Setting a table for six", "Mixing glazes", "Small dining spaces"] },
  { hub: "Gifting", pages: ["Wedding gift guide", "Housewarming ideas", "Corporate gifting", "How to wrap ceramics"] },
];

export function TopicCluster() {
  const [on, setOn] = useState(0);
  return (
    <div className="rounded-[6px] bg-navy p-5 text-white shadow-sheet">
      <div className="flex flex-wrap gap-2">
        {clusters.map((c, i) => (
          <button key={c.hub} type="button" aria-pressed={on === i} onClick={() => setOn(i)} className={cn("rounded-[4px] border px-3 py-2 text-sm font-semibold", on === i ? "border-orange bg-orange text-navy" : "border-white/30")}>
            {c.hub}
          </button>
        ))}
      </div>
      <div key={on} className="page-in mt-6 grid items-center gap-x-8 sm:grid-cols-[1fr_auto_1.4fr]">
        <p className="rounded-[4px] bg-peach p-4 text-center font-bold text-ink">
          Pillar page
          <span className="serif block text-2xl">{clusters[on].hub}</span>
        </p>
        <span aria-hidden className="mx-auto h-8 w-px bg-orange sm:h-px sm:w-8" />
        <ul className="space-y-2">
          {clusters[on].pages.map((p) => (
            <li key={p} className="border-l-4 border-orange bg-navy-2 px-3 py-2.5 text-sm">{p}</li>
          ))}
        </ul>
      </div>
      <p className="mt-6 text-xs text-mist">Sample cluster: each article links to the pillar, and the pillar links back.</p>
    </div>
  );
}
