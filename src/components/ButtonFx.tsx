"use client";

import { useEffect } from "react";
import { motionAllowed } from "@/lib/motion";

/** One set of listeners for every button on the site: each leans towards the mouse and sends out a ring when pressed. */
export function ButtonFx() {
  useEffect(() => {
    if (!motionAllowed()) return;
    const find = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>("button:not(:disabled), .btn:not(:disabled)") : null);
    let held: HTMLElement | null = null;
    const release = () => {
      held?.style.removeProperty("--px");
      held?.style.removeProperty("--py");
      held = null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = find(e.target);
      if (el !== held) release();
      if (!el) return;
      held = el;
      const r = el.getBoundingClientRect();
      // Main buttons pull further than tabs and list rows, which sit tight against their neighbours.
      const pull = el.classList.contains("btn") ? 12 : 4;
      el.style.setProperty("--px", `${((e.clientX - r.left) / r.width - 0.5) * pull}px`);
      el.style.setProperty("--py", `${((e.clientY - r.top) / r.height - 0.5) * pull * 0.6}px`);
    };
    const press = (e: PointerEvent) => {
      find(e.target)?.animate([{ boxShadow: "0 0 0 0 rgb(255 113 57 / 0.65)" }, { boxShadow: "0 0 0 16px rgb(255 113 57 / 0)" }], { duration: 550, easing: "ease-out" });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      release();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", press);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, []);
  return null;
}
