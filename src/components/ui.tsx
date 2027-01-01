"use client";

import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { motionAllowed } from "@/lib/motion";

export { cn };

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "light" | "navy";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

// --fill is the colour the three bars bring in on hover.
const variants = {
  primary: "bg-orange text-navy [--fill:var(--color-navy)] hover:text-white dark:[--fill:#fff] dark:hover:text-navy",
  navy: "bg-navy text-white [--fill:#fff] hover:text-navy",
  outline: "border border-navy text-ink [--fill:var(--color-ink)] hover:text-cream",
  light: "border border-white/40 text-white [--fill:#fff] hover:text-navy",
};

export function Button({ children, href, variant = "primary", className, type = "button", ...rest }: ButtonProps) {
  const cls = cn(
    "btn group relative isolate inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-[4px] px-6 py-3 text-[0.95rem] font-semibold disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );
  const inner = (
    <>
      {/* The logo's three bars rise one after another and fill the button. */}
      <span aria-hidden className="absolute -inset-px -z-10 flex">
        {["delay-0", "delay-75", "delay-150"].map((d) => (
          <i key={d} className={cn("-mr-px flex-1 origin-bottom scale-y-0 bg-(--fill) transition-[scale] duration-400 ease-out group-hover:scale-y-100 group-disabled:hidden", d)} />
        ))}
      </span>
      {children}
      <span aria-hidden className="relative size-4 shrink-0 overflow-hidden">
        <ArrowRight className="absolute inset-0 size-4 transition-[translate] duration-400 ease-out group-hover:translate-x-full" />
        <ArrowRight className="absolute inset-0 size-4 -translate-x-full transition-[translate] duration-400 ease-out group-hover:translate-x-0" />
      </span>
    </>
  );
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type={type} className={cls} {...rest}>
      {inner}
    </button>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-reveal="" className={className} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Counts up to `to` the first time it scrolls into view; shows the final value when motion is off. */
export function CountUp({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionAllowed()) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1100);
        setShown(p === 1 ? null : to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setShown(null);
    };
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {(shown ?? to).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function PageHero({ title, lede, children, aside }: { title: ReactNode; lede: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="border-b border-line">
      <div className={cn("wrap grid items-end gap-12 py-16 lg:py-16", aside ? "lg:grid-cols-[1.15fr_1fr]" : "")}>
        <div>
          <h1 className="display h-l max-w-4xl">{title}</h1>
          <p className="lede mt-6 text-slate-ink">{lede}</p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

export function Heading({ title, text, dark, className }: { title: ReactNode; text?: string; dark?: boolean; className?: string }) {
  return (
    <Reveal className={cn("grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-12", className)}>
      <h2 className="display h-l">{title}</h2>
      {text && <p className={cn("lede", dark ? "text-mist" : "text-slate-ink")}>{text}</p>}
    </Reveal>
  );
}

export function Faq({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="border-t border-line">
      {items.map(([q, a]) => (
        <details key={q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <Plus aria-hidden className="size-5 shrink-0 text-rust transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl pb-6 text-slate-ink">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function FinalCta({ title = "Let's build your search advantage.", text = "Tell us where your business is today and what you want search to do for it." }) {
  return (
    <section className="on-orange bg-orange text-navy">
      <Reveal className="wrap grid gap-10 py-14 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:py-16">
        <h2 className="display h-xl">{title}</h2>
        <div>
          <p className="lede">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact" variant="navy">
              Start a project inquiry
            </Button>
            <Button href="/audit" variant="outline">
              Try the demo audit
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function DemoNote({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={cn("flex items-start gap-2.5 text-sm", dark ? "text-mist" : "text-slate-ink")}>
      <span aria-hidden className="mt-[0.45em] size-2 shrink-0 bg-orange" />
      <span>{children}</span>
    </p>
  );
}

export function Field({
  label,
  error,
  children,
  id,
  hint,
  className,
}: {
  label: string;
  error?: string;
  children: ReactNode;
  id: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {hint && <span className="font-normal text-slate-ink"> {hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-rust">
          {error}
        </p>
      )}
    </div>
  );
}

/** Props that tie a control to its Field error for assistive tech. */
export const invalid = (id: string, error?: string) => ({
  id,
  name: id,
  "aria-invalid": !!error,
  "aria-describedby": error ? `${id}-error` : undefined,
});
