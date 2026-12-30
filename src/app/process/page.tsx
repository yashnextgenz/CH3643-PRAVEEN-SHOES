import { EnquiryBanner } from "@/components/sections/enquiry-banner";
import { PageHeader } from "@/components/sections/page-header";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Reveal } from "@/components/ui/reveal";
import { Stagger } from "@/components/ui/stagger";
import { stages } from "@/lib/content";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Shoe Upper Manufacturing Process | Praveen Shoes, Ambur",
  description:
    "How a shoe upper is made: pattern development, material selection, cutting, stitching, finishing and inspection at Praveen Shoes in Ambur, Tamil Nadu.",
  path: "/process",
});

const brief = [
  { title: "A reference", text: "A physical sample, a pattern set or a clear drawing." },
  { title: "The material", text: "Type, thickness and colour, or a swatch to match." },
  { title: "Sizes and last", text: "Your size range and the last the upper has to fit." },
  { title: "Quantity and timing", text: "Pairs per style and when you need them." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        lines={[["Six stages"], ["from pattern", 1.5], ["to packed pair", 0.5]]}
        intro="Every upper starts flat and ends in three dimensions. This is the route it takes."
        crumb="Manufacturing Process"
        path="/process"
        photo={images.cuttingBench}
        photoPosition="50% 70%"
      />
      <ProcessSteps stages={stages} />
      <section className="section">
        <div className="shell">
          <Stagger lines={[["What we need"], ["from you", 1.6], ["to begin", 0.5]]} className="text-heading" />
          <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {brief.map(({ title, text }, index) => (
              <li key={title} className="border-t-2 border-white py-6">
                <Reveal delay={index * 0.06}>
                  <h3 className="text-sub">{title}</h3>
                  <p className="mt-2 text-fog">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <EnquiryBanner lines={[["Ready to"], ["start with", 1.4], ["a sample?", 0.4]]} text="Share what you have. If something on the list is missing, we can work it out together." photo={images.measuringLeather} />
    </>
  );
}
