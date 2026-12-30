import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { Logo } from "@/components/ui/logo";
import { categories } from "@/lib/content";
import { navigation, site, whatsappUrl } from "@/lib/site";
import { BackToTop } from "./back-to-top";

const linkClass = "inline-block py-1.5 text-white/85 transition-colors duration-300 hover:text-white hover:underline hover:underline-offset-4";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-clip border-t border-line">
      <div className="shell pt-16 pb-24 lg:pt-24 lg:pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_1.1fr_1.3fr] lg:gap-10">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-fog">
              Shoe upper manufacturing in Ambur, Tamil Nadu. We make uppers for footwear businesses, not finished shoes.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className="caps mb-4 text-fog">Company</h2>
            <ul>
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Manufacturing">
            <h2 className="caps mb-4 text-fog">Manufacturing</h2>
            <ul>
              {categories.map(({ slug, title }) => (
                <li key={slug}>
                  <Link href={`/manufacturing#${slug}`} className={linkClass}>
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="caps mb-4 text-fog">Contact</h2>
            <address className="not-italic">
              <a href={site.phone.href} className={linkClass}>
                {site.phone.display}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                {site.email}
              </a>
              <p className="py-1.5 text-fog">{site.location.label}</p>
            </address>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 caps inline-flex min-h-12 items-center gap-3 border border-white/45 px-5 transition-colors duration-300 hover:bg-white hover:text-ink"
            >
              <FaWhatsapp aria-hidden className="size-5 text-white" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <p aria-hidden className="mt-16 font-display text-[clamp(2.5rem,11.3vw,11.5rem)] leading-none font-extralight tracking-[-0.03em] whitespace-nowrap text-white/12 uppercase">
          Praveen Shoes
        </p>
        <div aria-hidden className="rule mt-6 text-line" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-fog lg:pr-20">
          <p>© {new Date().getFullYear()} Praveen Shoes. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
