import { ContactSection } from "@/components/contact/contact-section";
import { PageHeader } from "@/components/sections/page-header";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Praveen Shoes | Shoe Upper Enquiries, Ambur",
  description:
    "Send a shoe upper manufacturing enquiry to Praveen Shoes in Ambur, Tamil Nadu. Call 98948 35099, message on WhatsApp or use the enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        lines={[["Tell us"], ["about", 1.8], ["your upper", 0.5]]}
        intro="Use the form, or reach us directly by phone, email or WhatsApp."
        crumb="Contact Us"
        path="/contact"
      />
      <ContactSection />
    </>
  );
}
