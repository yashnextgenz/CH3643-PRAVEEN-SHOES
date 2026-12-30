import { FaWhatsapp } from "react-icons/fa";
import { Reveal } from "@/components/ui/reveal";
import { Stagger } from "@/components/ui/stagger";
import { site, whatsappUrl } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";

export function ContactDetails() {
  const row = "border-t border-line py-5";
  const label = "text-sm text-fog";
  const value = "link-line font-display text-sub";
  return (
    <address className="not-italic">
      <dl>
        <div className={row}>
          <dt className={label}>Phone</dt>
          <dd className="mt-1">
            <a href={site.phone.href} className={value}>
              {site.phone.display}
            </a>
          </dd>
        </div>
        <div className={row}>
          <dt className={label}>Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${site.email}`} className="link-line font-display text-[clamp(1rem,0.9rem+0.45vw,1.25rem)] font-medium break-all">
              {site.email}
            </a>
          </dd>
        </div>
        <div className={row}>
          <dt className={label}>Location</dt>
          <dd className="mt-1">
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className={value}>
              {site.location.label}
            </a>
          </dd>
        </div>
      </dl>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 caps inline-flex min-h-13 items-center gap-3 border border-white/45 px-6 transition-colors duration-300 hover:bg-white hover:text-ink"
      >
        <FaWhatsapp aria-hidden className="size-5" /> Message us on WhatsApp
      </a>
    </address>
  );
}

export function ContactSection() {
  return (
    <section id="enquiry" className="shell section grid gap-14 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:col-span-5 lg:pr-10">
        <Stagger lines={[["Let's build"], ["something", 1.4], ["together.", 0.5]]} className="text-heading" />
        <p className="mt-5 mb-10 max-w-[42ch] text-lead text-fog">
          Looking for a reliable shoe upper manufacturing partner? Get in touch with us to discuss your requirements.
        </p>
        <ContactDetails />
      </Reveal>
      <div className="relative lg:col-span-7 lg:border-l lg:border-line lg:pl-[clamp(2.5rem,5vw,5rem)]">
        <EnquiryForm />
      </div>
    </section>
  );
}
