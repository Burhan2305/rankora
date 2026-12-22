"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type RefObject, useLayoutEffect, useSyncExternalStore } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
}

export { gsap };

/** True when the boot script in the root layout enabled the motion layer (`html.motion`). */
export const motionAllowed = () => typeof document !== "undefined" && document.documentElement.classList.contains("motion");

export function useMotion(scope: RefObject<Element | null>, setup: () => void) {
  useLayoutEffect(() => {
    if (!scope.current || !motionAllowed()) return;
    const ctx = gsap.context(setup, scope.current);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

const noop = () => () => {};
/** False during server render and hydration, true afterwards. */
export const useClient = () => useSyncExternalStore(noop, () => true, () => false);
