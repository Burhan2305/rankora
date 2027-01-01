"use client";

import { useState } from "react";
import { cn } from "./ui";

const nodes = [
  { x: 90, y: 60, label: "Guest posting", text: "A useful article on a publication your audience reads, with a link where it genuinely helps." },
  { x: 430, y: 45, label: "Editorial placements", text: "An editor chooses to reference your page because it adds something to their piece." },
  { x: 475, y: 210, label: "Contextual backlinks", text: "Links inside relevant copy, surrounded by words that explain why they're there." },
  { x: 390, y: 340, label: "Niche outreach", text: "Personal pitches to writers and sites that cover your subject." },
  { x: 110, y: 330, label: "Competitor research", text: "See which sites cite similar businesses, and why, to find realistic openings." },
  { x: 50, y: 195, label: "Profile analysis", text: "Review the links you already have for relevance, quality and possible risk." },
];

export function LinkNetwork() {
  const [on, setOn] = useState(0);
  return (
    <div>
      <div className="relative mx-auto aspect-[520/390] w-full max-w-2xl">
        <svg viewBox="0 0 520 390" aria-hidden className="absolute inset-0 size-full">
          {nodes.map((n, i) => (
            <path
              key={n.label}
              d={`M${n.x} ${n.y} Q ${(n.x + 260) / 2} ${n.y} 260 195`}
              fill="none"
              stroke={on === i ? "#ff7139" : "#ffffff"}
              strokeOpacity={on === i ? 1 : 0.25}
              strokeWidth={on === i ? 3 : 1.5}
              className="pulse-link"
            />
          ))}
          <circle cx="260" cy="195" r="58" fill="#ff7139" />
          <text x="260" y="192" textAnchor="middle" fontSize="17" fontWeight="800" fill="#14243a">Your</text>
          <text x="260" y="213" textAnchor="middle" fontSize="17" fontWeight="800" fill="#14243a">website</text>
        </svg>
        {nodes.map((n, i) => (
          <button
            key={n.label}
            type="button"
            aria-pressed={on === i}
            onClick={() => setOn(i)}
            onPointerEnter={() => setOn(i)}
            onFocus={() => setOn(i)}
            style={{ left: `${(n.x / 520) * 100}%`, top: `${(n.y / 390) * 100}%` }}
            className={cn(
              "absolute w-24 -translate-x-1/2 -translate-y-1/2 rounded-[4px] border px-2 py-1.5 text-center text-xs leading-tight font-semibold transition-colors sm:w-36 sm:py-2.5 sm:text-sm",
              on === i ? "border-orange bg-orange text-navy" : "border-white/30 bg-navy-2 text-white",
            )}
          >
            {n.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mx-auto mt-6 min-h-[3.2em] max-w-xl text-center text-mist">
        <b className="text-white">{nodes[on].label}.</b> {nodes[on].text}
      </p>
    </div>
  );
}
