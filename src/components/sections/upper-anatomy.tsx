"use client";

import { useState } from "react";

/** General footwear terminology, drawn as a derby upper seen from the side. */
const parts = [
  {
    id: "toe",
    name: "Toe cap",
    text: "Covers the front of the vamp. It takes the most scuffing and sets the look of the toe.",
    path: "M742 316C802 330 850 366 862 430H716c-4-42 6-82 26-114Z",
  },
  {
    id: "vamp",
    name: "Vamp",
    text: "The front of the upper. It flexes with every step, so the direction of stretch matters most here.",
    path: "M566 268l38-10c46 28 92 46 138 58-20 32-30 72-26 114H462c22-66 58-120 104-162Z",
  },
  {
    id: "tongue",
    name: "Tongue",
    text: "Sits under the laces and spreads their pressure across the foot.",
    path: "M404 128c-2-24 12-46 40-42 40 48 100 118 160 172l-38 10Z",
  },
  {
    id: "eyestay",
    name: "Eyestay",
    text: "The reinforced strip that carries the eyelets and the pull of the laces.",
    path: "M404 128l162 140c-14 14-27 29-38 45L364 172c14-13 28-28 40-44Z",
  },
  {
    id: "quarter",
    name: "Quarter",
    text: "The side panels. They wrap the heel and midfoot and hold the shape of the topline.",
    path: "M176 186c62 32 130 30 188-14l164 141c-28 34-50 72-66 117H254c-10-62-44-100-60-158-8-30-14-58-18-86Z",
  },
  {
    id: "counter",
    name: "Heel counter",
    text: "Stiffens the back of the upper so the heel stays in place.",
    path: "M116 146c18 18 38 31 60 40 4 28 10 56 18 86 16 58 50 96 60 158H106C86 330 90 236 116 146Z",
  },
] as const;

const eyelets = [
  [408, 158],
  [441, 186.5],
  [474, 215],
  [507, 243.5],
  [538, 271],
];

type PartId = (typeof parts)[number]["id"];

export function UpperAnatomy() {
  const [active, setActive] = useState<PartId>("vamp");

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
      <svg viewBox="70 60 820 420" className="w-full" role="img" aria-label="Side view of a shoe upper divided into its pattern pieces">
        {/* Far side of the collar, seen through the opening */}
        <path d="M116 146c90-26 190-32 288-18-14 16-26 31-40 44-58 44-126 46-188 14-22-9-42-22-60-40Z" fill="#2f2f32" stroke="var(--color-fog)" />
        {parts.map(({ id, path }) => {
          const on = id === active;
          return (
            <g key={id} onPointerEnter={() => setActive(id)} onClick={() => setActive(id)} className="cursor-pointer">
              <path
                d={path}
                className="transition-[fill] duration-500"
                fill={on ? "var(--color-white)" : "var(--color-coal)"}
                stroke="var(--color-fog)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
        <g aria-hidden pointerEvents="none" fill="none" stroke="var(--color-fog)" strokeWidth="1.3" strokeDasharray="6 4.5">
          <path d="M730 322c-19 32-28 68-25 102" />
          <path d="M554 280c-40 40-72 88-92 146" transform="translate(12 2)" />
          <path d="M186 200c60 26 122 22 178-18" />
          <path d="M186 192c4 26 10 50 18 78 16 56 48 94 59 154" />
          <path d="M373 176l157 135" transform="translate(4 -6)" />
          <path d="M124 160c-20 86-24 168-8 262" />
        </g>
        <g aria-hidden pointerEvents="none" fill="var(--color-ink)" stroke="var(--color-fog)" strokeWidth="1.5">
          {eyelets.map(([cx, cy]) => (
            <circle key={cx} cx={cx - 6} cy={cy + 6} r="6" />
          ))}
        </g>
        {/* Where our work ends and the shoemaker's begins */}
        <path d="M106 430c4 12 8 20 14 26h724c10-6 16-14 18-26" fill="none" stroke="var(--color-fog)" strokeWidth="1.5" strokeDasharray="3 5" />
      </svg>

      <div>
        <ul className="border-t border-line">
          {parts.map(({ id, name, text }) => {
            const on = id === active;
            return (
              <li key={id} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`part-${id}`}
                  onClick={() => setActive(id)}
                  className="flex min-h-12 w-full items-center justify-between gap-4 py-2 text-left font-display text-sub font-medium"
                >
                  {name}
                  <span aria-hidden className={`rule text-white transition-[width] duration-500 ease-out-soft ${on ? "w-14" : "w-0"}`} />
                </button>
                <div
                  id={`part-${id}`}
                  inert={!on}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <p className="overflow-hidden text-fog">
                    <span className="block pb-4">{text}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
