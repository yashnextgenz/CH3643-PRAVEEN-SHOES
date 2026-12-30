"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Stepper } from "@/components/ui/stepper";
import { images } from "@/lib/images";
import { motionOk, useGsap } from "@/lib/use-gsap";
import type { Leather, PartId } from "./hero/upper-model";
import type { UpperScene } from "./hero/upper-scene";

/** Demonstration colours for the 3D upper, in the order the arrows step through. */
const leathers: (Leather & { name: string })[] = [
  { name: "White leather", main: "#d9d9d7", trim: "#a5a5a4", thread: "#8d8d8d" },
  { name: "Black leather", main: "#1d1d1e", trim: "#101011", thread: "#c9c9c9" },
  { name: "Tan leather", main: "#8f4c25", trim: "#5e2c14", thread: "#ffd98a" },
  { name: "Oxblood leather", main: "#5d0f19", trim: "#3a0910", thread: "#d9a3a0" },
];

const labels: { id: PartId; name: string; wide?: boolean }[] = [
  { id: "toe", name: "Toe cap" },
  { id: "vamp", name: "Vamp" },
  { id: "quarterR", name: "Quarter" },
  { id: "eyestayL", name: "Eyestay", wide: true },
  { id: "tongue", name: "Tongue" },
  { id: "collar", name: "Collar", wide: true },
  { id: "counter", name: "Heel counter" },
];

/** Copy changes with the 3D story; each beat owns a stretch of the scroll. */
const setup: Parameters<typeof useGsap>[1] = ({ gsap, media }) => {
  media.add(motionOk, () => {
    gsap
      .timeline({
        defaults: { ease: "none", duration: 0.08 },
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom bottom", scrub: 0.4 },
      })
      .to("[data-beat='0']", { autoAlpha: 0, y: -60 }, 0.05)
      .fromTo("[data-beat='1']", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0 }, 0.24)
      .to("[data-beat='1']", { autoAlpha: 0, y: -60 }, 0.48)
      .fromTo("[data-beat='2']", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0 }, 0.6)
      .fromTo("[data-floor]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16 }, 0.54)
      .to({}, { duration: 0.3 }, 0.7);
  });
};

export function Hero() {
  const scope = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef(new Map<PartId, HTMLElement>());
  const scene = useRef<UpperScene | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<PartId | null>(null);
  const [leather, setLeather] = useState(0);
  // Quarters and eyestays come in pairs that share one label.
  const isActive = (id: PartId) => active?.replace(/[LR]$/, "") === id.replace(/[LR]$/, "");
  useGsap(scope, setup);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = scope.current;
    if (!canvas || !track) return;
    let cancelled = false;
    const still = !window.matchMedia(motionOk).matches;

    const update = () => {
      const { top, height } = track.getBoundingClientRect();
      const distance = height - window.innerHeight;
      scene.current?.setProgress(still || distance <= 0 ? 0 : -top / distance);
    };

    const load = async () => {
      try {
        const { createUpperScene } = await import("./hero/upper-scene");
        if (cancelled) return;
        scene.current = createUpperScene({
          canvas,
          leather: leathers[0],
          second: leathers[1],
          still,
          onHover: setActive,
          onFrame: (places, apart) => {
            const shown = Math.max(0, apart * 4 - 3);
            for (const element of labelRefs.current.values()) element.style.opacity = String(shown);
            for (const { id, x, y } of places) {
              const element = labelRefs.current.get(id);
              if (!element) continue;
              element.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
              // Labels near the right edge open to the left instead.
              element.toggleAttribute("data-flip", x > canvas.clientWidth - 140);
            }
          },
        });
        update();
        await scene.current.ready;
        if (!cancelled) setReady(true);
      } catch {
        // No WebGL: the still picture of the upper stays in place.
      }
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(load, { timeout: 1200 }) : window.setTimeout(load, 150);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      window.removeEventListener("scroll", update);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const step = (by: 1 | -1) => {
    const next = (leather + by + leathers.length) % leathers.length;
    setLeather(next);
    scene.current?.setLeather(leathers[next], by);
  };

  const beat = "shell absolute inset-x-0 bottom-0 pb-28 lg:top-0 lg:flex lg:flex-col lg:justify-center lg:pt-16 lg:pb-0";
  const word = "block overflow-clip pb-[0.08em]";

  return (
    <div ref={scope}>
      <div data-hero className="relative h-[420svh] motion-reduce:h-svh motion-reduce:min-h-[40rem]">
        <section className="sticky top-0 h-svh min-h-[36rem] overflow-clip">
          <div aria-hidden className="shafts absolute inset-0" />
          <div data-floor aria-hidden className="stage-floor invisible absolute inset-0" />

          {/* Drawn from the model itself: shown until it loads, and wherever WebGL is missing. */}
          <Image
            src={images.heroStill.src}
            alt=""
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 40vw, 60vw"
            className={`hero-still absolute transition-opacity duration-300 ${ready ? "opacity-0 delay-300" : "opacity-100"}`}
          />

          <canvas
            ref={canvasRef}
            role="img"
            aria-label="3D model of a leather shoe upper. Scroll to see it separate into its pattern pieces and be stitched together."
            className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-300 active:cursor-grabbing ${ready ? "opacity-100" : "opacity-0"}`}
          />

          <div aria-hidden className="pointer-events-none absolute inset-0">
            {labels.map(({ id, name, wide }) => (
              <span
                key={id}
                ref={(element) => {
                  if (element) labelRefs.current.set(id, element);
                  return () => void labelRefs.current.delete(id);
                }}
                className={`group/label absolute top-0 left-0 opacity-0 ${wide ? "max-lg:hidden" : ""}`}
              >
                <span className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-white" />
                <span className="absolute bottom-1 left-0 h-7 w-px bg-white/70" />
                <span
                  data-on={isActive(id) || undefined}
                  className="absolute bottom-8 left-0 border border-white/40 bg-ink/85 px-2.5 py-1 font-display text-xs whitespace-nowrap transition-colors duration-300 group-data-flip/label:right-0 group-data-flip/label:left-auto data-on:bg-white data-on:text-ink lg:text-[0.8125rem]"
                >
                  {name}
                </span>
              </span>
            ))}
          </div>

          <div className="pointer-events-none [&_a]:pointer-events-auto">
            <div data-beat="0" className="shell absolute inset-0 flex flex-col justify-end pb-24 lg:block lg:pb-0">
              {/* On wide screens the two halves sit either side of the shoes. */}
              <h1 className="text-hero lg:static">
                <span className="block lg:absolute lg:top-[24%] lg:left-[clamp(1.25rem,4.5vw,4.5rem)]">
                  <span className={word}>
                    <span className="animate-rise block">Crafting </span>
                  </span>
                  <span className={`${word} pl-[1.6em] lg:pl-[1.1em]`}>
                    <span className="animate-rise block [animation-delay:90ms]">Quality. </span>
                  </span>
                </span>
                <span className="block lg:absolute lg:right-[clamp(1.25rem,4.5vw,4.5rem)] lg:bottom-[25%]">
                  <span className={word}>
                    <span className="animate-rise block [animation-delay:180ms]">Building </span>
                  </span>
                  <span className={`${word} pl-[0.8em] lg:pl-0`}>
                    <span className="animate-rise block [animation-delay:270ms]">Excellence.</span>
                  </span>
                </span>
              </h1>
              <div className="lg:absolute lg:bottom-10 lg:left-[clamp(1.25rem,4.5vw,4.5rem)]">
                <p className="animate-appear mt-4 max-w-[25rem] text-white/85 lg:max-w-[min(23.4rem,26vw)] [animation-delay:350ms] max-lg:[@media(max-height:700px)]:hidden">
                  Specialized in manufacturing quality shoe uppers with attention to material, precision, craftsmanship and consistency.
                </p>
                <div className="animate-appear mt-5 flex flex-wrap items-center gap-x-7 gap-y-2 [animation-delay:450ms] lg:mt-6 lg:flex-col lg:items-start">
                  <ButtonLink href="/manufacturing">Explore Our Manufacturing</ButtonLink>
                  <ButtonLink href="/contact" variant="text" className="max-sm:[@media(max-height:760px)]:hidden">
                    Discuss Your Requirements
                  </ButtonLink>
                </div>
              </div>
            </div>

            <div data-beat="1" className={`${beat} invisible motion-reduce:hidden`}>
              <h2 className="text-title">
                <span className="block">Every </span>
                <span className="block pl-[1em]">upper </span>
                <span className="block">starts in </span>
                <span className="block pl-[0.6em]">pieces.</span>
              </h2>
              <p className="mt-6 max-w-[25rem] text-white/85 lg:max-w-[min(22rem,28vw)]">
                Vamp, quarters, tongue, toe cap and counter are cut separately before anything is sewn.
              </p>
            </div>

            <div data-beat="2" className={`${beat} invisible motion-reduce:hidden lg:justify-start lg:pt-[17svh]`}>
              <h2 className="text-title">
                <span className="block">Then stitched </span>
                <span className="block pl-[1.4em]">into one.</span>
              </h2>
              <p className="mt-6 max-w-[25rem] text-white/85 lg:max-w-[min(22rem,24vw)]">
                The finished upper is what we make. The footwear maker adds the sole.
              </p>
            </div>
          </div>

          <div
            role="group"
            aria-label="Leather colour of the 3D model"
            className={`shell absolute inset-x-0 bottom-5 flex items-center justify-between gap-4 transition-opacity duration-700 lg:right-24 lg:bottom-9 lg:left-auto lg:w-auto lg:justify-end lg:px-0 ${ready ? "" : "pointer-events-none opacity-0"}`}
          >
            <Stepper index={leather} count={leathers.length} onStep={step} previous="Previous leather" next="Next leather" />
            <p aria-live="polite" className="caps border-b border-white/45 pb-1 text-[0.6875rem] max-lg:mr-16 whitespace-nowrap max-lg:tracking-normal max-[24.25rem]:sr-only lg:mr-0 lg:w-36 lg:text-xs">
              {leathers[leather].name}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
