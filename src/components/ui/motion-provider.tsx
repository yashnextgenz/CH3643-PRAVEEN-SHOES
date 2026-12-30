"use client";

import { LazyMotion, MotionConfig } from "framer-motion";

// Split out so the animation engine downloads after the page is interactive.
const loadFeatures = () => import("./motion-features").then((module) => module.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
