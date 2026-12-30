"use client";

import { useEffect, type RefObject } from "react";
import type { gsap as Gsap } from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

type Setup = (tools: { gsap: typeof Gsap; ScrollTrigger: typeof ScrollTriggerType; media: gsap.MatchMedia }) => void;

export const motionOk = "(prefers-reduced-motion: no-preference)";
export const desktopMotion = `(min-width: 1024px) and ${motionOk}`;
export const mobileMotion = `(max-width: 1023px) and ${motionOk}`;

/**
 * Loads GSAP after hydration and runs `setup` scoped to `scope`.
 * Everything created inside is reverted on unmount. `setup` must be a
 * module-level function so that the effect runs once.
 */
export function useGsap(scope: RefObject<HTMLElement | null>, setup: Setup) {
  useEffect(() => {
    let cancelled = false;
    let media: gsap.MatchMedia | undefined;

    const load = () => Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || !scope.current) return;
      gsap.registerPlugin(ScrollTrigger);
      media = gsap.matchMedia(scope.current);
      setup({ gsap, ScrollTrigger, media });
    });

    // Wait for a quiet moment so loading GSAP never competes with first input.
    // Safari has no requestIdleCallback; a short timeout stands in for it.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(load, { timeout: 1500 }) : window.setTimeout(load, 200);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      media?.revert();
    };
  }, [scope, setup]);
}
