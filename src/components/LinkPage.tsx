"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { motionAllowed } from "@/lib/motion";
import { cn } from "./ui";

const stages = [
  ["Research", "Understand the pages that deserve links, the audience and where similar sites are referenced.", "A target page list and a realistic brief"],
  ["Prospecting", "Find publications and sites with real readers and a topical fit, then remove anything built only to sell links.", "A reviewed prospect list with reasons"],
  ["Outreach", "Write to a named person with a specific idea. Follow up once or twice, and respect a no.", "Personal pitches and a reply log"],
  ["Editorial Review", "The publication's editor judges the piece. We revise to their standards; they keep the final say.", "A draft the editor is happy to publish"],
  ["Placement", "The content goes live. We check the link, its context and any sponsorship labelling required.", "A live URL, checked and recorded"],
  ["Monitoring", "Watch that the page stays live and indexed, and note referral visits and related changes.", "A plain monthly link report"],
] as const;

export function LinkPipeline() {
  const [on, setOn] = useState(0);
  return (
    <div className="mt-14">
      <div role="tablist" aria-label="Link building process" className="grid grid-cols-2 gap-px bg-white/20 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map(([n], i) => (
          <button key={n} role="tab" type="button" aria-selected={on === i} aria-controls="stage-panel" onClick={() => setOn(i)} className={cn("relative px-4 pt-5 pb-6 text-left font-bold transition-colors", on === i ? "bg-orange text-navy" : "bg-navy-2 hover:bg-navy")}>
            <span className="serif block text-2xl">{i + 1}</span>
            {n}
            <span aria-hidden className={cn("absolute right-0 bottom-0 left-0 h-1.5", i <= on ? "bg-peach" : "bg-transparent")} />
          </button>
        ))}
      </div>
      <div id="stage-panel" role="tabpanel" aria-live="polite" className="min-h-48 border-x border-b border-white/20 p-6 sm:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={on} initial={motionAllowed() ? { opacity: 0, x: 18 } : false} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: motionAllowed() ? 0.12 : 0 } }} className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
            <p className="serif text-2xl leading-snug sm:text-3xl">{stages[on][1]}</p>
            <p className="self-end border-t border-orange pt-3 text-mist">
              <span className="block text-sm">What you receive</span>
              <b className="text-lg text-white">{stages[on][2]}</b>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const factors = ["Covers our subject", "Real, engaged readers", "Named editors and authors", "Sells links openly or in bulk"];

/** A small scoring toy: which signals make a prospect worth approaching. */
export function RelevanceCheck() {
  const [picked, setPicked] = useState<boolean[]>([true, true, false, false]);
  const bad = picked[3];
  const good = picked.slice(0, 3).filter(Boolean).length;
  const verdict = bad ? "Skip it. A site that sells links in bulk is a risk, whatever else it offers." : good === 3 ? "Worth a thoughtful, personal pitch." : good === 2 ? "Look closer before pitching." : "Probably not a fit.";
  return (
    <fieldset className="sheet p-5 shadow-sheet">
      <legend className="sr-only">Evaluate a sample prospect</legend>
      <p className="font-semibold">Weigh up a sample prospect</p>
      <div className="mt-3 divide-y divide-line">
        {factors.map((f, i) => (
          <label key={f} className="flex cursor-pointer items-center gap-3 py-3">
            <input type="checkbox" className="size-5 accent-[#ff7139]" checked={picked[i]} onChange={() => setPicked(picked.map((p, j) => (j === i ? !p : p)))} />
            {f}
          </label>
        ))}
      </div>
      <p aria-live="polite" className={cn("mt-3 rounded-[4px] p-4 font-semibold", bad || good < 2 ? "bg-peach" : "bg-navy text-white")}>{verdict}</p>
    </fieldset>
  );
}
