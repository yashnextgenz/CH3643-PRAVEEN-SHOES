"use client";

import Image from "next/image";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Stagger } from "@/components/ui/stagger";
import { images, type Photo } from "@/lib/images";
import { desktopMotion, useGsap } from "@/lib/use-gsap";

const tiles: { photo: Photo; className: string; drift: number; sizes: string }[] = [
  { photo: images.postBedOperator, className: "col-span-2 aspect-[3/2] lg:col-span-6 lg:col-start-1", drift: 0, sizes: "(min-width: 1024px) 50vw, 100vw" },
  { photo: images.needleCloseUp, className: "aspect-[3/4] lg:col-span-3 lg:col-start-7 lg:mt-24", drift: -50, sizes: "(min-width: 1024px) 25vw, 50vw" },
  { photo: images.leatherRolls, className: "aspect-[3/4] lg:col-span-3 lg:col-start-10", drift: -110, sizes: "(min-width: 1024px) 25vw, 50vw" },
];

const setup: Parameters<typeof useGsap>[1] = ({ gsap, media }) => {
  media.add(desktopMotion, () => {
    gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((tile) => {
      gsap.to(tile, {
        y: Number(tile.dataset.drift),
        ease: "none",
        scrollTrigger: { trigger: "[data-gallery]", start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    });
  });
};

export function GalleryPreview() {
  const scope = useRef<HTMLDivElement>(null);
  useGsap(scope, setup);
  return (
    <div ref={scope}>
      <section data-gallery className="section overflow-clip">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Stagger lines={[["Hands,"], ["machines", 1.2], ["and material", 0.4], ["up close", 2.2]]} className="text-heading" />
            <ButtonLink href="/gallery" variant="outline">
              Open the gallery
            </ButtonLink>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-12 lg:gap-6">
            {tiles.map(({ photo, className, drift, sizes }) => (
              <div key={photo.alt} data-drift={drift} className={`relative overflow-hidden ${className}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes={sizes} placeholder="blur" className="mono object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
