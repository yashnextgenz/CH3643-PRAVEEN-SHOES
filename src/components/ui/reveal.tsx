"use client";

import { m, type Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const variants: Record<"up" | "unmask", Variants> = {
  up: {
    hidden: { opacity: 0, y: 28 },
    shown: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay } }),
  },
  unmask: {
    hidden: { clipPath: "inset(0% 0% 100% 0%)" },
    shown: (delay: number) => ({ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease, delay } }),
  },
};

type Props = {
  children: React.ReactNode;
  effect?: "up" | "unmask";
  delay?: number;
  className?: string;
};

/** Entrance used across the site: text rises, photographs unmask downwards. */
export function Reveal({ children, effect = "up", delay = 0, className }: Props) {
  // The outer element is what gets observed: a fully clipped element never
  // counts as "in view", so the clip has to live on a child.
  return (
    <m.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <m.div data-reveal className="h-full" variants={variants[effect]} custom={delay}>
        {children}
      </m.div>
    </m.div>
  );
}
