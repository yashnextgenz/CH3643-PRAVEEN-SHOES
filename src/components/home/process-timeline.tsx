"use client";

import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import type { Stage } from "@/lib/content";
import { desktopMotion, mobileMotion, useGsap } from "@/lib/use-gsap";

/**
 * Desktop: the section is taller than the screen and its inner panel is
 * `position: sticky`, so scrolling moves the track sideways without GSAP
 * having to insert a pin spacer (no layout shift).
 * Mobile: a plain vertical timeline whose line fills as you read.
 */
const setup: Parameters<typeof useGsap>[1] = ({ gsap, ScrollTrigger, media }) => {
  const select = <T extends HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector);

  const activate = (steps: HTMLElement[], reached: (step: HTMLElement) => boolean) =>
    steps.forEach((step) => step.toggleAttribute("data-active", reached(step)));

  const run = (axis: "x" | "y", build: (list: HTMLElement, line: HTMLElement, steps: HTMLElement[]) => void) => {
    const [list] = select<HTMLElement>("[data-track]");
    const [line] = select<HTMLElement>(`[data-line-${axis}]`);
    const steps = select<HTMLElement>("[data-step]");
    list.setAttribute("data-armed", "");
    build(list, line, steps);
    return () => {
      list.removeAttribute("data-armed");
      steps.forEach((step) => step.removeAttribute("data-active"));
    };
  };

  media.add(desktopMotion, () =>
    run("x", (list, line, steps) => {
      const travel = () => Math.max(0, list.scrollWidth - document.documentElement.clientWidth);
      // The line draws across the first screen as the section arrives, then
      // covers the rest while the track moves sideways.
      const lead = 0.36;
      let arrived = 0;
      let travelled = 0;
      const draw = () => {
        const filled = lead * arrived + (1 - lead) * travelled;
        gsap.set(line, { scaleX: filled });
        activate(steps, (step) => step.offsetLeft <= list.scrollWidth * filled);
      };
      draw();
      ScrollTrigger.create({
        trigger: "[data-process]",
        start: "top 65%",
        end: "top top",
        onUpdate: ({ progress }) => {
          arrived = progress;
          draw();
        },
      });
      gsap.to(list, {
        x: () => -travel(),
        ease: "none",
        onUpdate() {
          travelled = this.progress();
          draw();
        },
        scrollTrigger: {
          trigger: "[data-process]",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
    }),
  );

  media.add(mobileMotion, () =>
    run("y", (list, line, steps) => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: list,
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
            onUpdate: ({ progress }) => activate(steps, (step) => step.offsetTop <= list.offsetHeight * progress),
          },
        },
      );
    }),
  );
};

export function ProcessTimeline({ stages }: { stages: Stage[] }) {
  const scope = useRef<HTMLDivElement>(null);
  useGsap(scope, setup);

  return (
    <div ref={scope}>
      <section data-process className="motion-safe:lg:h-[340vh]">
        <div className="shafts-soft flex flex-col justify-center gap-12 overflow-clip py-20 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:h-svh motion-safe:lg:min-h-[38rem] motion-safe:lg:gap-[6svh] motion-safe:lg:pt-24 motion-safe:lg:pb-8 motion-reduce:lg:overflow-x-auto">
          <div className="shell flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-heading">
              <span className="block">From flat pattern </span>
              <span className="block pl-[1.4em]">to finished upper</span>
            </h2>
            <ButtonLink href="/process" variant="outline">
              See the full process
            </ButtonLink>
          </div>

          <ol
            data-track
            className="group/track relative mx-[clamp(1.25rem,4.5vw,4.5rem)] flex flex-col gap-12 lg:mx-0 lg:w-max lg:flex-row lg:gap-8 lg:px-[clamp(1.25rem,4.5vw,4.5rem)]"
          >
            <li aria-hidden className="absolute top-0 bottom-0 left-[5px] w-px bg-line lg:inset-x-0 lg:top-[5px] lg:bottom-auto lg:h-px lg:w-auto">
              <span data-line-y className="block h-full w-full origin-top bg-white lg:hidden" />
              <span data-line-x className="hidden h-full w-full origin-left bg-white lg:block" />
            </li>
            {stages.map(({ title, short, photo }, index) => (
              <li
                key={title}
                data-step
                className="group relative pl-9 lg:w-[clamp(19rem,27vw,27rem)] lg:pt-10 lg:pl-0"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 size-[11px] rounded-full bg-white transition-colors duration-500 group-data-armed/track:not-group-data-active:bg-line"
                />
                <div className="overflow-hidden transition-[clip-path] duration-1000 ease-out-soft group-data-armed/track:not-group-data-active:[clip-path:inset(0_0_100%_0)]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 27vw, 90vw"
                    placeholder="blur"
                    className="mono aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[clamp(14rem,40svh,26rem)]"
                  />
                </div>
                <div className="mt-5 flex gap-4 transition-[opacity,transform] delay-150 duration-700 ease-out-soft group-data-armed/track:not-group-data-active:translate-y-4 group-data-armed/track:not-group-data-active:opacity-0">
                  <span className="pt-1 font-display text-sm font-light text-fog tabular-nums">{String(index + 1).padStart(3, "0")}</span>
                  <div>
                    <h3 className="text-sub">{title}</h3>
                    <p className="mt-1.5 max-w-[34ch] text-fog">{short}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
