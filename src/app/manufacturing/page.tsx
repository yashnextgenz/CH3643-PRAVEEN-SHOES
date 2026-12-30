import Image from "next/image";
import { AnatomySection } from "@/components/sections/anatomy-section";
import { EnquiryBanner } from "@/components/sections/enquiry-banner";
import { Materials } from "@/components/sections/materials";
import { PageHeader } from "@/components/sections/page-header";
import { Frame } from "@/components/ui/frame";
import { Reveal } from "@/components/ui/reveal";
import { categories } from "@/lib/content";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Shoe Upper Manufacturing | Leather & Synthetic Uppers | Praveen Shoes",
  description:
    "Men's, women's and children's shoe uppers in leather, synthetic and textile materials, made to your pattern or sample by Praveen Shoes in Ambur, India.",
  path: "/manufacturing",
});

export default function ManufacturingPage() {
  return (
    <>
      <PageHeader
        lines={[["Shoe uppers,"], ["cut and stitched", 1.2], ["to your style", 0.4]]}
        intro="We manufacture the upper only. You bring the style, the last and the sole; we make the part that shapes the shoe."
        crumb="Manufacturing"
        path="/manufacturing"
        photo={images.cylinderArm}
        photoPosition="50% 55%"
      />

      <section className="section shell" aria-labelledby="categories-title">
        <Reveal>
          <h2 id="categories-title" className="text-heading">
            <span className="block">Upper </span>
            <span className="block pl-[1.2em]">categories</span>
          </h2>
          <p className="mt-5 max-w-[56ch] text-lead text-fog">
            Each style is confirmed against your sample or drawing before production. If yours falls between two
            categories, tell us what you need.
          </p>
        </Reveal>
        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-28">
          {categories.map(({ slug, title, detail, share, photo }, index) => {
            const flipped = index % 2 === 1;
            return (
              <article key={slug} id={slug} className="grid items-center gap-8 lg:grid-cols-12">
                <Reveal className={flipped ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-7"}>
                  <Frame side={flipped ? "right" : "left"} className={flipped ? "max-lg:mr-3" : "max-lg:ml-3"}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    placeholder="blur"
                    className={`w-full object-cover ${flipped ? "aspect-[4/3] lg:aspect-[1/1]" : "aspect-[4/3]"}`}
                  />
                  </Frame>
                </Reveal>
                <Reveal className={flipped ? "lg:order-1 lg:col-span-5" : "lg:col-span-4 lg:col-start-9"} delay={0.1}>
                  <h3 className="text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] leading-tight font-light tracking-[-0.015em] uppercase">{title}</h3>
                  <p className="mt-4 text-lead text-fog">{detail}</p>
                  <h4 className="caps mt-8 text-fog">Useful to include in your enquiry</h4>
                  <ul className="mt-2">
                    {share.map((item) => (
                      <li key={item} className="flex items-center gap-4 border-b border-line py-2.5">
                        <span aria-hidden className="rule w-6 text-white" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <AnatomySection />
      <Materials />
      <EnquiryBanner
        lines={[["Tell us"], ["which upper", 1.5], ["you need", 0.5]]}
        text="A photo and a quantity are enough to start. We will come back with questions about construction and material."
        photo={images.stitchingTan}
      />
    </>
  );
}
