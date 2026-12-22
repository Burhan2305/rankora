"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { cases, expertise, process4 } from "@/lib/content";
import { gsap, useMotion } from "@/lib/motion";
import { Spark } from "./Spark";
import { cn, Reveal } from "./ui";

export function HeroTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  useMotion(ref, () => {
    gsap.from("[data-word]", { yPercent: 110, duration: 1.1, stagger: 0.14, ease: "expo.out" });
  });
  return (
    <h1 ref={ref} className="display text-[clamp(2.75rem,0.6rem+11vw,6rem)] whitespace-nowrap lg:text-[clamp(4.2rem,0.5rem+6vw,6.6rem)]">
      {["Get Found.", "Get Chosen.", "Grow."].map((w, i) => (
        <span key={w} className="block overflow-hidden pb-[0.08em]">
          <span data-word className={cn("block", i === 2 && "text-orange")}>
            {w}
          </span>
        </span>
      ))}
    </h1>
  );
}

export function Expertise() {
  const [on, setOn] = useState(0);
  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
      <ul className="border-t border-navy">
        {expertise.map((s, i) => (
          <li key={s.name} className="border-b border-line">
            <Link
              href={s.href}
              onPointerEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              className={cn("group flex items-center justify-between gap-6 py-5 transition-[padding,background-color] duration-300 lg:py-6", on === i && "lg:bg-peach lg:px-5")}
            >
              <span>
                <span className="h-m block">{s.name}</span>
                <span className="mt-1.5 block text-slate-ink lg:hidden">{s.text}</span>
              </span>
              <ArrowUpRight aria-hidden className="size-7 shrink-0 text-rust transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="hidden self-start rounded-[6px] bg-navy p-9 text-white lg:sticky lg:top-28 lg:block">
        <div key={on} className="page-in">
          <p className="serif text-3xl leading-snug text-peach">{expertise[on].text}</p>
          <p className="mt-10 text-sm text-mist">Typical outputs</p>
          <ul className="mt-3 border-t border-white/20">
            {expertise[on].outputs.split(", ").map((o) => (
              <li key={o} className="border-b border-white/20 py-3 font-semibold first-letter:uppercase">
                {o}
              </li>
            ))}
          </ul>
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
    <ol ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
      <li aria-hidden className="absolute top-0 right-0 left-0 hidden h-1 bg-line md:block">
        <span data-track className="block h-full origin-left bg-orange" />
      </li>
      {process4.map((p, i) => (
        <li key={p.title} className="border-l-4 border-orange pl-5 md:border-l-0 md:pt-9 md:pl-0">
          <Reveal delay={i * 90}>
            <span className="serif text-4xl text-rust">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="h-m mt-3">{p.title}</h3>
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
