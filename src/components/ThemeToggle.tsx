"use client";

import { Moon, Sun } from "lucide-react";
import { motionAllowed } from "@/lib/motion";

/** Switches html.dark. The boot script in the root layout sets the first value before paint. */
export function ThemeToggle() {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const apply = () => {
      const dark = root.classList.toggle("dark");
      try {
        localStorage.setItem("rankora-theme", dark ? "dark" : "light");
      } catch {}
    };
    if (!document.startViewTransition || !motionAllowed()) return apply();
    // The new theme opens as a circle from the button.
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    document.startViewTransition(apply);
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-line hover:border-orange hover:text-rust">
      <Sun aria-hidden className="col-start-1 row-start-1 size-5 translate-y-9 rotate-90 transition-[translate,rotate] duration-500 dark:translate-y-0 dark:rotate-0" />
      <Moon aria-hidden className="col-start-1 row-start-1 size-5 transition-[translate,rotate] duration-500 dark:-translate-y-9 dark:-rotate-90" />
    </button>
  );
}
