import { ContactSection } from "@/components/contact/contact-section";
import { AboutIntro } from "@/components/home/about-intro";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { Hero } from "@/components/home/hero";
import { ProcessTimeline } from "@/components/home/process-timeline";
import { Specialization } from "@/components/home/specialization";
import { WhyChoose } from "@/components/home/why-choose";
import { AnatomySection } from "@/components/sections/anatomy-section";
import { Materials } from "@/components/sections/materials";
import { stages } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Praveen Shoes | Shoe Upper Manufacturers in Ambur, Tamil Nadu",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <AnatomySection />
      <Specialization />
      <ProcessTimeline stages={stages} />
      <Materials />
      <WhyChoose />
      <GalleryPreview />
      <ContactSection />
    </>
  );
}
