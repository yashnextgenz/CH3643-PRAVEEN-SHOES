"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const toTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };
  return (
    <button type="button" onClick={toTop} className="group inline-flex min-h-11 items-center gap-3 text-fog transition-colors hover:text-white">
      Back to top
      <ArrowUp aria-hidden className="size-4 text-white transition-transform duration-300 group-hover:-translate-y-1" />
    </button>
  );
}
