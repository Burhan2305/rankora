"use client";

import { Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { motionAllowed } from "@/lib/motion";

/** Each search raises the brand's three bars at its own spot on the field. */
const searches = [
  { q: "handmade ceramic dinner set", from: 18, at: [14, 14] },
  { q: "wedding gift ideas lahore", from: 24, at: [16, 11] },
  { q: "stoneware plates for six", from: 12, at: [12, 15] },
] as const;

const N = 27;
const TYPE = 55; // ms per letter
const CLIMB = 2600;
const HOLD = 2600;
const SINK = 700;

type Rgb = readonly [number, number, number];
type Faces = { page: Rgb; top: Rgb; left: Rgb; right: Rgb };
const light: Faces = { page: [248, 247, 242], top: [255, 255, 255], left: [205, 212, 221], right: [168, 180, 196] };
const dark: Faces = { page: [11, 21, 38], top: [66, 99, 148], left: [35, 58, 94], right: [20, 36, 62] };
const hot = { top: [255, 166, 125], left: [255, 113, 57], right: [214, 80, 28] } as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const mix = (a: Rgb, b: Rgb, k: number): Rgb => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const css = (c: Rgb) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;

/** The logo's three rising bars, climbing out of a living field of search results. */
export function HeroField() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const typed = useRef<HTMLSpanElement>(null);
  const place = useRef<HTMLElement>(null);
  const gain = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = box.current!;
    const ctx = canvas.current!.getContext("2d")!;
    const root = document.documentElement;
    const moving = motionAllowed();
    const desktop = window.matchMedia("(min-width: 64rem)");
    let w = 0;
    let h = 0;
    let raf = 0;
    let index = 0;
    let began = 0; // when the current search started
    let clock = 0;
    let last = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, want: 0 };

    const draw = () => {
      // While leaving the page the refs are emptied a moment before the observers stop.
      if (!card.current) return;
      // The same breakpoint as the CSS: w leaves out the scrollbar, so it cannot decide this.
      const wide = desktop.matches;
      const tw = wide ? Math.min(36, w / 50) : Math.max(11, Math.min(20, w / 32));
      const th = tw * 0.54;
      const ox = w * (wide ? 0.74 : 0.5);
      const oy = h * (wide ? 0.66 : 0.7) - (N - 1) * th;
      const lift = Math.min(tw * 10, h * 0.4);
      const isDark = root.classList.contains("dark");
      const faces = isDark ? dark : light;

      const s = searches[index];
      const t = clock - began;
      const typing = s.q.length * TYPE;
      const up = moving ? smooth(clamp((t - typing) / CLIMB)) : 1;
      const down = moving ? smooth(clamp((t - typing - CLIMB - HOLD) / SINK)) : 0;
      const p = up * (1 - down);
      const wave = clock / 1000;
      const [ti, tj] = s.at;

      ctx.clearRect(0, 0, w, h);
      if (p > 0) {
        const gx = ox + (ti - tj) * tw;
        const gy = oy + (ti + tj) * th - lift * p * 0.5;
        const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, lift * 1.5);
        glow.addColorStop(0, `rgba(255,113,57,${(isDark ? 0.34 : 0.2) * p})`);
        glow.addColorStop(1, "rgba(255,113,57,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      }

      // Screen position of the mouse, turned back into a place on the field.
      const a = (mouse.x - ox) / tw;
      const b = (mouse.y - oy) / th;
      const mi = (a + b) / 2;
      const mj = (b - a) / 2;
      const half = (N - 1) / 2;
      const hw = tw * 0.86;
      const hh = th * 0.86;

      for (let sum = 0; sum <= 2 * (N - 1); sum++) {
        for (let i = Math.max(0, sum - N + 1); i <= Math.min(N - 1, sum); i++) {
          const j = sum - i;
          const r = Math.hypot(i - half, j - half) / half;
          const edge = smooth(clamp((1.04 - r) / 0.45));
          if (edge < 0.02) continue;
          const rise = moving ? smooth(clamp(clock / 1100 - r * 0.9)) : 1;

          const swell = 0.5 + 0.27 * Math.sin(i * 0.52 + wave * 0.9) + 0.23 * Math.sin(j * 0.61 - wave * 0.7 + i * 0.2);
          const near = Math.exp(-((i - mi) ** 2 + (j - mj) ** 2) / 5) * mouse.on;
          const dist = Math.hypot(i - ti, j - tj);
          // A ring runs outward from the spot as its bars start to climb.
          const ring = moving ? Math.exp(-((dist - clamp((t - typing) / 1500) * 16) ** 2) / 2) * (t > typing && t < typing + 1500 ? 1 - (t - typing) / 1500 : 0) : 0;
          let height = (4 + (swell * 2.6 + near * 2.6 + ring * 1.6) * tw) * edge;

          const step = i + j === ti + tj ? i - ti : 9;
          const brand = Math.abs(step) <= 1;
          if (brand) height += (lift * [0.4, 0.7, 1][step + 1] - height) * p;
          height *= rise;

          const heat = brand ? p : Math.max(0.5 * Math.exp(-(dist * dist) / 7) * p, near * 0.45, ring * 0.35);
          const x = ox + (i - j) * tw;
          const y = oy + sum * th;
          const paint = (face: "top" | "left" | "right") => css(mix(faces.page, mix(faces[face], hot[face], heat), edge * rise));

          ctx.fillStyle = paint("left");
          ctx.beginPath();
          ctx.moveTo(x - hw, y - height);
          ctx.lineTo(x, y + hh - height);
          ctx.lineTo(x, y + hh);
          ctx.lineTo(x - hw, y);
          ctx.fill();
          ctx.fillStyle = paint("right");
          ctx.beginPath();
          ctx.moveTo(x + hw, y - height);
          ctx.lineTo(x, y + hh - height);
          ctx.lineTo(x, y + hh);
          ctx.lineTo(x + hw, y);
          ctx.fill();
          ctx.fillStyle = paint("top");
          ctx.beginPath();
          ctx.moveTo(x, y - hh - height);
          ctx.lineTo(x + hw, y - height);
          ctx.lineTo(x, y + hh - height);
          ctx.lineTo(x - hw, y - height);
          ctx.fill();
        }
      }

      // The card rides on top of the tallest bar, kept inside the picture.
      const cw = card.current.offsetWidth / 2 + 12;
      const cx = Math.min(w - cw, Math.max(cw, ox + (ti + 1 - tj + 1) * tw));
      const cy = oy + (ti + tj) * th - Math.max(lift * p, tw * 2.4) - th - 14;
      card.current.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-100%)`;
      card.current.style.opacity = String(1 - down);
      const letters = moving ? Math.min(s.q.length, Math.floor(t / TYPE)) : s.q.length;
      const rank = Math.round(s.from - (s.from - 1) * up);
      typed.current!.textContent = s.q.slice(0, letters);
      place.current!.textContent = `#${rank}`;
      gain.current!.textContent = rank < s.from ? `▲ ${s.from - rank}` : "";
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      // Capped, so returning to the tab carries on instead of jumping ahead.
      clock += Math.min(50, now - last);
      last = now;
      const s = searches[index];
      if (clock - began > s.q.length * TYPE + CLIMB + HOLD + SINK) {
        index = (index + 1) % searches.length;
        began = clock;
      }
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      mouse.on += (mouse.want - mouse.on) * 0.08;
      draw();
    };

    const resize = () => {
      w = host.clientWidth;
      h = host.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ctx.canvas.width = w * dpr;
      ctx.canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const size = new ResizeObserver(resize);
    size.observe(host);
    const theme = new MutationObserver(draw);
    theme.observe(root, { attributes: true, attributeFilter: ["class"] });
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting || !moving) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    });
    seen.observe(host);

    const section = host.parentElement!;
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      mouse.want = 1;
    };
    const leave = () => {
      mouse.want = 0;
    };
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      theme.disconnect();
      seen.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={box}
      role="img"
      aria-label="Illustration: a search is typed and a sample website's bars climb from a low position to first place. Demo data."
      className="relative -mt-6 h-[26rem] overflow-hidden lg:absolute lg:inset-0 lg:mt-0 lg:h-auto"
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full lg:mask-[linear-gradient(to_right,transparent_38%,#000_56%)]" />
      <div ref={card} aria-hidden className="sheet absolute top-0 left-0 w-[17.5rem] p-3 opacity-0 shadow-sheet">
        <p className="flex h-9 items-center gap-2 rounded-full border border-line px-3 text-sm whitespace-nowrap">
          <Search className="size-4 shrink-0 text-rust" />
          <span>
            <span ref={typed} />
            <span className="caret ml-px inline-block h-4 w-0.5 translate-y-0.5 bg-orange" />
          </span>
        </p>
        <p className="mt-2 flex items-baseline gap-2.5 px-1">
          <b ref={place} className="min-w-12 text-2xl leading-none font-extrabold tabular-nums" />
          <span className="text-sm text-slate-ink">yourstore.example</span>
          <span ref={gain} className="ml-auto text-sm font-semibold text-good tabular-nums" />
        </p>
      </div>
    </div>
  );
}
