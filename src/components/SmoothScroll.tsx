"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

/** Turns the steps of a mouse wheel into one continuous glide. Touch scrolling is left alone. */
export function SmoothScroll() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("rankora-motion") === "off") return;
    } catch {}
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: 0.09,
      // On for everyone unless the visitor switched motion off here, same as the portfolio.
      respectReducedMotion: false,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      // The page stays still behind open menus and dialogs, and under anything that uses the wheel itself.
      virtualScroll: ({ event }) =>
        !event.defaultPrevented && !document.querySelector("dialog:modal") && getComputedStyle(document.body).overflowY !== "hidden",
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
