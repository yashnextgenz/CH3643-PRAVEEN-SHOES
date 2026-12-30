import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Stagger, type Line } from "@/components/ui/stagger";
import { images, type Photo } from "@/lib/images";
import { site } from "@/lib/site";

type Props = { lines: Line[]; text: string; photo?: Photo };

export function EnquiryBanner({ lines, text, photo = images.stitchLines }: Props) {
  return (
    <section className="relative isolate overflow-clip">
      <Image src={photo.src} alt="" fill sizes="100vw" placeholder="blur" className="-z-20 object-cover brightness-125 grayscale" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/75 to-ink/10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-ink via-transparent to-ink" />
      <div className="shell section grid items-end gap-10 lg:grid-cols-12">
        <Stagger lines={lines} className="text-title lg:col-span-8" />
        <div className="lg:col-span-4">
          <p className="max-w-[40ch] text-lead text-white/85">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <ButtonLink href="/contact">Discuss Your Requirements</ButtonLink>
            <ButtonLink href={site.phone.href} variant="text">
              Call {site.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
