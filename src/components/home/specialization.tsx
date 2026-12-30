"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Stagger } from "@/components/ui/stagger";
import { categories } from "@/lib/content";

/** Large list of categories; the photograph beside it follows the pointer or keyboard focus. */
export function Specialization() {
  const [active, setActive] = useState(0);

  return (
    <section className="shell section">
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <Stagger lines={[["Uppers for"], ["the footwear", 1.6], ["you build", 0.6]]} className="text-heading lg:col-span-7" />
        <Reveal className="lg:col-span-4 lg:col-start-9">
          <p className="text-lead text-fog">
            Choose the closest category to start the conversation. The exact scope is confirmed against your sample or drawing.
          </p>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-x-8 lg:mt-20 lg:grid-cols-12">
        <div aria-hidden className="relative hidden overflow-hidden bg-coal lg:col-span-5 lg:block">
          {categories.map(({ slug, photo }, index) => (
            <Image
              key={slug}
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 1px"
              placeholder="blur"
              className={`object-cover transition-[opacity,scale] duration-700 ease-out-soft ${index === active ? "opacity-100" : "scale-105 opacity-0"}`}
            />
          ))}
        </div>
        <ul className="lg:col-span-7">
          {categories.map(({ slug, title, short, photo }, index) => (
            <li key={slug} className="border-t border-line last:border-b max-lg:border-t-0 max-lg:last:border-b-0">
              <Link
                href={`/manufacturing#${slug}`}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="group block max-lg:pb-10 lg:py-7"
              >
                <Image src={photo.src} alt={photo.alt} sizes="(min-width: 1024px) 1px, 100vw" placeholder="blur" className="mb-4 aspect-[3/2] w-full object-cover lg:hidden" />
                <h3
                  className={`text-[clamp(1.5rem,1.1rem+1.7vw,2.75rem)] leading-tight font-light tracking-[-0.015em] uppercase transition-[translate,opacity] duration-500 ease-out-soft ${index === active ? "lg:translate-x-6" : "lg:opacity-55"}`}
                >
                  {title}
                </h3>
                <p className={`mt-1 text-fog transition-[translate] duration-500 ease-out-soft ${index === active ? "lg:translate-x-6" : ""}`}>{short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
