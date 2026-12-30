import { Reveal } from "@/components/ui/reveal";
import { Stagger } from "@/components/ui/stagger";
import { UpperAnatomy } from "./upper-anatomy";

export function AnatomySection() {
  return (
    <section className="section">
      <div className="shell">
        <Stagger lines={[["We make everything"], ["above the sole,", 1.6], ["and only that", 0.6]]} className="text-heading" />
        <Reveal>
          <p className="mt-7 max-w-[56ch] text-lead text-fog">
            The upper is the stitched part of a shoe that wraps the foot. We cut and close it; you last it, sole it and
            finish the pair under your own brand.
          </p>
        </Reveal>
        <Reveal className="mt-10 lg:mt-14" delay={0.1}>
          <UpperAnatomy />
        </Reveal>
      </div>
    </section>
  );
}
