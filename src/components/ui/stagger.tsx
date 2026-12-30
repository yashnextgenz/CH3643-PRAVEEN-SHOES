"use client";

import { m } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** A line of text and how far it is pushed in, in ems. */
export type Line = [text: string, indent?: number];

type Props = { lines: Line[]; as?: "h1" | "h2" | "p"; className?: string; id?: string };

/** Headline set as loose, stepped lines. Reads as one sentence to assistive tech. */
export function Stagger({ lines, as: Tag = "h2", className = "", id }: Props) {
  return (
    <Tag id={id} className={className}>
      {lines.map(([text, indent = 0], index) => (
        <m.span
          key={text}
          className="block"
          style={{ paddingLeft: `calc(${indent}em * var(--step, 1))` }}
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.2 }}
        >
          <m.span
            data-reveal
            className="block"
            variants={{
              hidden: { opacity: 0, x: index % 2 ? 40 : -40 },
              shown: { opacity: 1, x: 0, transition: { duration: 0.9, ease, delay: index * 0.08 } },
            }}
          >
            {text}{" "}
          </m.span>
        </m.span>
      ))}
    </Tag>
  );
}
