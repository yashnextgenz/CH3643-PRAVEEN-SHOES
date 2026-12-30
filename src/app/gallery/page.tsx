import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { EnquiryBanner } from "@/components/sections/enquiry-banner";
import { PageHeader } from "@/components/sections/page-header";
import { gallery } from "@/lib/content";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Gallery | Shoe Upper Production & Materials | Praveen Shoes",
  description:
    "Photographs of shoe upper stitching, cutting, leather and textile materials and finished upper details from the world of Praveen Shoes, Ambur.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        lines={[["The work,"], ["up close", 1.6]]}
        intro="Machines, materials and the details that separate one upper from another."
        crumb="Gallery"
        path="/gallery"
      />
      <section className="shell pt-10 pb-20 lg:pt-14 lg:pb-32">
        <h2 className="sr-only">Photographs</h2>
        <GalleryGrid items={gallery} />
        {site.imagesAreRepresentative && (
          <p className="mt-8 max-w-[60ch] text-sm text-fog">
            These photographs are representative of shoe upper production and materials. They do not show our own premises or staff.
          </p>
        )}
      </section>
      <EnquiryBanner lines={[["Want to see"], ["a specific", 1.4], ["type of upper?", 0.3]]} text="Ask us for photographs or a sample of the construction you are interested in." photo={images.leatherRolls} />
    </>
  );
}
