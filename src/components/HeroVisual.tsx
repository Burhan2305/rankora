"use client";

import { Search, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gsap, motionAllowed, useMotion } from "@/lib/motion";
import { cn } from "./ui";

const rivals = ["bigmarket.example", "dailydeals.example", "homefinds.example"];
const steps = [4, 3, 2, 1];

/** The hero's picture of the job: one result working its way up a search page, with the signals around it. */
export function HeroVisual() {
  const root = useRef<HTMLDivElement>(null);
  // The finished state is rendered first, so it is what shows when motion is off.
  const [step, setStep] = useState(steps.length - 1);

  useEffect(() => {
    if (!motionAllowed()) return;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % (steps.length + 2);
      setStep(Math.min(i, steps.length - 1));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  useMotion(root, () => {
    gsap.from("[data-line]", { strokeDasharray: "0 1", duration: 2, delay: 0.4, ease: "power2.inOut" });
    gsap.from("[data-bar]", { scaleY: 0, transformOrigin: "bottom", stagger: 0.05, delay: 0.6 });
    gsap.to("[data-float]", { yPercent: -14, ease: "none", scrollTrigger: { trigger: root.current, start: "top 20%", end: "bottom top", scrub: true } });
  });

  const rank = steps[step];
  const rows = [...rivals];
  rows.splice(rank - 1, 0, "yourstore.example");

  return (
    <div ref={root} role="img" aria-label="Illustration: a sample website climbing a search results page, beside traffic, keyword and backlink charts. Demo data." className="relative pb-6">
      <div aria-hidden className="grid gap-4 sm:grid-cols-[1.15fr_1fr]">
        <div className="sheet p-4 shadow-sheet sm:row-span-2">
          <div className="flex items-center gap-2.5 rounded-full border border-line px-4 py-2.5 text-sm">
            <Search className="size-4 text-slate" /> handmade ceramic dinner set
          </div>
          <ol className="mt-3 space-y-2">
            {rows.map((site, i) => {
              const you = site === "yourstore.example";
              return (
                <motion.li layout={motionAllowed()} transition={{ type: "spring", stiffness: 260, damping: 28 }} key={site} className={cn("flex gap-3 rounded-[4px] p-2.5", you && "relative z-10 bg-peach ring-2 ring-orange")}>
                  <span className={cn("w-6 text-2xl leading-none font-extrabold tabular-nums", you ? "text-rust" : "text-mist")}>{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs text-slate-ink">{site}</span>
                    {you ? (
                      <span className="block text-sm font-bold">Handmade Ceramic Dinner Sets</span>
                    ) : (
                      <>
                        <span className="mt-1.5 block h-2 w-11/12 rounded-sm bg-mist/60" />
                        <span className="mt-1.5 block h-2 w-3/5 rounded-sm bg-line" />
                      </>
                    )}
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>
        <div className="rounded-[6px] bg-navy p-4 text-white">
          <p className="flex items-center justify-between text-sm text-mist">
            Organic traffic <TrendingUp className="size-4 text-orange" />
          </p>
          <svg viewBox="0 0 200 80" className="mt-3 w-full">
            {[20, 45, 70].map((y) => (
              <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#fff" strokeOpacity=".1" />
            ))}
            <path data-line pathLength={1} d="M2 70 L22 66 L40 68 L58 58 L76 60 L96 49 L114 51 L134 38 L152 34 L172 20 L198 8" fill="none" stroke="#ff7139" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <p className="mt-2 flex justify-between text-xs text-mist">
            <span>Jan</span>
            <span>Dec</span>
          </p>
        </div>
        <div className="sheet p-4">
          <p className="text-sm text-slate-ink">New referring domains</p>
          <div className="mt-3 flex h-16 items-end gap-1.5">
            {[22, 30, 26, 41, 38, 52, 49, 63, 70, 66, 84, 96].map((h, i) => (
              <span data-bar key={i} className={cn("flex-1", i > 8 ? "bg-orange" : "bg-navy")} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div data-float aria-hidden className="sheet relative z-20 mt-4 flex flex-wrap gap-x-6 gap-y-2 px-4 py-3 text-sm shadow-sheet sm:mr-8 sm:ml-6">
        {[["dinner set price", 6, 3], ["ceramic plates", 12, 7], ["gift for new home", 19, 11]].map(([k, from, to]) => (
          <span key={k} className="flex items-center gap-2">
            <span className="text-slate-ink">{k}</span>
            <b className="tabular-nums">#{to}</b>
            <span className="font-semibold text-good tabular-nums">▲{Number(from) - Number(to)}</span>
          </span>
        ))}
      </div>
      <p className="mt-3 text-right text-xs text-slate-ink">Illustration with demo data. Not a promised result.</p>
    </div>
  );
}
