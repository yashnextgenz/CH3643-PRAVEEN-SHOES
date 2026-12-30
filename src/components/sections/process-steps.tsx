"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Stage } from "@/lib/content";

/** Text scrolls on the left while the matching photograph is unmasked on the right. */
export function ProcessSteps({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    listRef.current?.querySelectorAll("li").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="shell section grid lg:grid-cols-12 lg:gap-8">
      <ol ref={listRef} className="space-y-16 lg:col-span-5 lg:space-y-0">
        {stages.map(({ title, detail, photo }, index) => (
          <li
            key={title}
            data-index={index}
            className={`transition-opacity duration-500 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center ${index === active ? "" : "lg:opacity-75"}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes="(min-width: 1024px) 1px, 100vw"
              placeholder="blur"
              className="mono mb-6 aspect-[4/3] w-full object-cover lg:hidden"
            />
            <span aria-hidden className="font-display text-sm font-light text-fog tabular-nums">
              {String(index + 1).padStart(3, "0")}/{stages.length}
            </span>
            <h2 className="mt-3 text-heading">{title}</h2>
            <p className="mt-4 max-w-[46ch] text-lead text-fog">{detail}</p>
          </li>
        ))}
      </ol>
      <div className="hidden lg:col-span-6 lg:col-start-7 lg:block" aria-hidden>
        <div className="sticky top-[14vh] h-[72vh] overflow-hidden">
          {stages.map(({ title, photo }, index) => (
            <Image
              key={title}
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 48vw, 1px"
              placeholder="blur"
              className={`mono object-cover ${index <= active ? "[clip-path:inset(0)]" : "[clip-path:inset(100%_0_0_0)]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
