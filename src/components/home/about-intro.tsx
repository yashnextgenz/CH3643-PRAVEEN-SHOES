"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Frame } from "@/components/ui/frame";
import { Reveal } from "@/components/ui/reveal";
import { Stagger } from "@/components/ui/stagger";
import { Stepper } from "@/components/ui/stepper";
import { images } from "@/lib/images";

const slides = [images.markingLeather, images.cuttingBlack, images.postBedOperator, images.mensUpper];

export function AboutIntro() {
  const [[index, direction], setSlide] = useState<[number, 1 | -1]>([0, 1]);
  const { src, alt } = slides[index];

  return (
    <section className="shell section overflow-x-clip">
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="group relative aspect-[4/3] overflow-hidden bg-coal lg:aspect-[6/5]">
            <AnimatePresence initial={false} custom={direction}>
              <m.div
                key={alt}
                className="absolute inset-0"
                custom={direction}
                variants={{
                  enter: (from: number) => ({ clipPath: from > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }),
                  rest: { clipPath: "inset(0% 0% 0% 0%)" },
                  leave: { opacity: 0.999 },
                }}
                initial="enter"
                animate="rest"
                exit="leave"
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 48vw, 100vw" className="mono object-cover" />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-6">
          <Stagger lines={[["Built on", 1.4], ["craftsmanship."], ["Driven by", 0.7], ["precision.", 2]]} className="text-heading" />
          <Stepper
            index={index}
            count={slides.length}
            onStep={(by) => setSlide(([current]) => [(current + by + slides.length) % slides.length, by])}
            previous="Previous photograph"
            next="Next photograph"
            className="mt-10 lg:mt-14 lg:justify-end"
          />
        </div>
        <Reveal className="lg:col-span-4 lg:col-start-2 lg:self-center lg:text-right">
          <p className="text-lead text-fog">
            Praveen Shoes specializes in shoe upper manufacturing, combining skilled workmanship, carefully selected
            materials and attention to detail to deliver quality upper components for footwear businesses.
          </p>
          <ButtonLink href="/about" variant="text" className="mt-6">
            Explore About Us
          </ButtonLink>
        </Reveal>
        <div className="group max-lg:pr-6 lg:col-span-4 lg:col-start-7 lg:-mt-24">
          <Frame>
            <Image
              src={images.heroUpper.src}
              alt={images.heroUpper.alt}
              sizes="(min-width: 1024px) 32vw, 100vw"
              placeholder="blur"
              className="mono aspect-[4/3] w-full object-cover"
            />
          </Frame>
        </div>
      </div>
    </section>
  );
}
