"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, useRef, useState } from "react";
import { cases, expertise, process4 } from "@/lib/content";
import { gsap, useMotion } from "@/lib/motion";
import { ExpertiseVisual } from "./ExpertiseVisual";
import { Spark } from "./Spark";
import { cn, Reveal } from "./ui";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function HeroTitle() {
  return (
    <h1 aria-label="Get Found. Get Chosen. Grow." className="display text-[clamp(2.75rem,0.6rem+11vw,6rem)] whitespace-nowrap lg:text-[clamp(4.4rem,0.5rem+6.4vw,7.5rem)]">
      {["Get Found.", "Get Chosen."].map((w, i) => (
        <span key={w} aria-hidden className="block overflow-hidden pb-[0.08em]">
          <span className="rise-line block" style={delay(i * 130)}>
            {w}
          </span>
        </span>
      ))}
      <span aria-hidden className="block pb-[0.08em] text-orange">
        {[..."Grow."].map((c, i) => (
          <span key={i} className="grow-letter inline-block" style={delay(420 + i * 90)}>
            {c}
          </span>
        ))}
      </span>
    </h1>
  );
}

/** Runs through the six disciplines by itself; pointing at or tabbing into it holds it on one. */
export function Expertise() {
  const [on, setOn] = useState(0);
  const current = expertise[on];
  return (
    <div className="group/list mt-10 grid gap-10 lg:mt-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
      <ul className="border-t border-line lg:flex lg:flex-col">
        {expertise.map((s, i) => (
          <li key={s.name} className="relative border-b border-line lg:flex-1">
            <Link
              href={s.href}
              onPointerEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              className={cn("group flex h-full items-center justify-between gap-6 py-4 transition-[padding,color] duration-400 ease-out lg:py-3", on === i ? "lg:pl-4" : "lg:text-slate-ink")}
            >
              <span>
                <span className="block text-xl leading-tight font-bold tracking-tight">{s.name}</span>
                <span className="mt-1 block text-slate-ink lg:sr-only">{s.text}</span>
              </span>
              <ArrowUpRight aria-hidden className={cn("size-5 shrink-0 text-rust transition-[translate,opacity] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5", on !== i && "lg:opacity-40")} />
            </Link>
            {on === i && <span aria-hidden onAnimationEnd={() => setOn((i + 1) % expertise.length)} className="timer absolute -bottom-px left-0 hidden h-0.5 w-full origin-left bg-orange group-focus-within/list:[animation-play-state:paused] group-hover/list:[animation-play-state:paused] lg:block" />}
          </li>
        ))}
      </ul>
      {/* Repeats what the list already says, so it is hidden from screen readers. */}
      <div aria-hidden className="hidden overflow-hidden rounded-[10px] bg-navy text-white shadow-sheet lg:block">
        <div key={on} className="flex h-full flex-col">
          <div className="mx-auto w-full max-w-[35rem] px-6 pt-6">
            <ExpertiseVisual index={on} />
          </div>
          <div className="page-in mt-auto border-t border-white/15 px-7 py-5">
            <p className="serif text-xl leading-snug text-peach">{current.text}</p>
            <p className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
              {current.outputs.split(", ").map((o) => (
                <span key={o} className="rounded-full border border-white/25 px-3 py-1">
                  {o[0].toUpperCase() + o.slice(1)}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  useMotion(ref, () => {
    gsap.fromTo("[data-track]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 60%", scrub: 0.5 } });
  });
  return (
    <ol ref={ref} className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-8">
      <li aria-hidden className="absolute top-0 right-0 left-0 hidden h-1 bg-line md:block">
        <span data-track className="block h-full origin-left bg-orange" />
      </li>
      {process4.map((p, i) => (
        <li key={p.title} className="border-l-4 border-orange pl-5 md:border-l-0 md:pt-9 md:pl-0">
          <Reveal delay={i * 90}>
            <span className="serif text-3xl text-rust">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="h-m mt-2">{p.title}</h3>
            <p className="mt-3 text-slate-ink">{p.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function CaseList() {
  return (
    <ul className="mt-14 border-t border-navy">
      {cases.map((c) => (
        <li key={c.slug} className="border-b border-line">
          <Reveal>
            <Link href={`/case-studies/${c.slug}`} className="group grid items-center gap-6 py-8 transition-colors hover:bg-white md:grid-cols-[1.4fr_1fr_auto] md:px-5">
              <span>
                <span className="inline-block bg-peach px-2 py-0.5 text-xs font-semibold">Fictional concept, illustrative data</span>
                <span className="h-m mt-3 block">{c.title}</span>
                <span className="mt-2 block max-w-xl text-slate-ink">{c.summary}</span>
              </span>
              <span>
                <Spark data={c.series} label={`${c.metric}: illustrative upward trend`} />
                <span className="mt-1 block text-sm text-slate-ink">{c.metric}, 12 illustrative months</span>
              </span>
              <ArrowUpRight aria-hidden className="hidden size-9 text-rust transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:block" />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
