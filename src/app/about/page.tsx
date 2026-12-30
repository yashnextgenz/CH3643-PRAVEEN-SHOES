import Image from "next/image";
import { EnquiryBanner } from "@/components/sections/enquiry-banner";
import { PageHeader } from "@/components/sections/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Stagger } from "@/components/ui/stagger";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Praveen Shoes | Shoe Upper Manufacturing Company, Ambur",
  description:
    "Praveen Shoes is a shoe upper manufacturing company in Ambur, Tamil Nadu. Learn how we approach material, stitching and workmanship for footwear businesses.",
  path: "/about",
});

const principles = [
  { title: "Respect the material", text: "Leather, synthetic and textile each stretch, fold and mark differently. The way a piece is cut and stitched follows from that." },
  { title: "Get the seam right", text: "An upper is only as good as its seams. Even stitch length, clean corners and tidy edges are the work itself, not a final touch." },
  { title: "Match the sample", text: "Your approved sample is the reference. When something is unclear we ask before cutting, not after." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        lines={[["A workshop"], ["built around", 1.6], ["one component", 0.5]]}
        intro="Praveen Shoes manufactures shoe uppers in Ambur, Tamil Nadu, for businesses that make and sell footwear."
        crumb="About Us"
        path="/about"
        photo={images.operatorStitching}
        photoPosition="50% 60%"
      />

      <section className="section shell grid gap-10 lg:grid-cols-12">
        <Stagger lines={[["Built on", 1.4], ["craftsmanship."], ["Driven by", 0.7], ["precision.", 2]]} className="text-heading lg:col-span-6" />
        <Reveal className="text-lead text-fog lg:col-span-5 lg:col-start-8" delay={0.1}>
          <p>
            Praveen Shoes specializes in shoe upper manufacturing, combining skilled workmanship, carefully selected
            materials and attention to detail to deliver quality upper components for footwear businesses.
          </p>
          <p className="mt-5">
            Ambur is one of Tamil Nadu&apos;s established leather and footwear towns. Working here keeps us close to the
            materials, trims and trade knowledge that a good upper depends on.
          </p>
        </Reveal>
      </section>

      <section className="grid lg:grid-cols-2">
        <Reveal effect="unmask" className="group lg:sticky lg:top-0 lg:h-screen">
          <Image
            src={images.postBed.src}
            alt={images.postBed.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className="mono aspect-[4/5] size-full object-cover lg:aspect-auto"
          />
        </Reveal>
        <div className="shell section lg:pl-[clamp(3rem,7vw,7rem)]">
          <Stagger lines={[["What guides"], ["the work", 1.5]]} className="text-heading" />
          <ul className="mt-10 lg:mt-20">
            {principles.map(({ title, text }) => (
              <li key={title} className="border-t border-line py-10 lg:py-16">
                <Reveal>
                  <h3 className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] tracking-[-0.02em]">{title}</h3>
                  <p className="mt-3 max-w-[44ch] text-lead text-fog">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section shell">
        <Stagger lines={[["Clear about"], ["where we fit", 1.5], ["in your supply chain", 0.4]]} className="text-heading" />
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <h3 className="border-b-2 border-white pb-3 text-sub">What we make</h3>
            <p className="mt-6 max-w-[46ch] text-lead">
              Stitched shoe uppers and their related components, supplied to footwear manufacturers, brands and
              wholesalers who complete the shoe.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="border-b-2 border-line pb-3 text-sub text-fog">What we don&apos;t make</h3>
            <p className="mt-6 max-w-[46ch] text-lead text-fog">
              Finished shoes. We do not attach soles, run a retail store or sell footwear online.
            </p>
          </Reveal>
        </div>
      </section>

      <EnquiryBanner lines={[["Have a style"], ["ready to be", 1.4], ["made?", 0.4]]} text="Send a sample, a pattern or a drawing and tell us the quantity you have in mind." />
    </>
  );
}
