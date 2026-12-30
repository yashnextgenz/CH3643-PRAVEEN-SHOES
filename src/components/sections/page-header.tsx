import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/ui/json-ld";
import { Frame } from "@/components/ui/frame";
import { Stagger, type Line } from "@/components/ui/stagger";
import type { Photo } from "@/lib/images";
import { site } from "@/lib/site";

type Props = { lines: Line[]; intro: string; crumb: string; path: string; photo?: Photo; photoPosition?: string };

/** Opening for inner pages: stepped title in the window light, photograph overlapping it. */
export function PageHeader({ lines, intro, crumb, path, photo, photoPosition = "50% 50%" }: Props) {
  return (
    <header className="relative isolate">
      <div aria-hidden className="shafts absolute inset-x-0 top-0 -z-10 h-[max(48rem,100svh)]" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: crumb, item: `${site.url}${path}` },
          ],
        }}
      />
      <div className="shell pt-32 pb-14 lg:pt-40 lg:pb-16">
        <nav aria-label="Breadcrumb" className="caps text-[0.75rem] text-white/75">
          <ol className="flex items-center gap-3">
            <li>
              <Link href="/" className="link-line py-1 hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden className="rule w-6 text-white" />
            <li aria-current="page" className="text-white">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="mt-10 grid items-end gap-8 lg:mt-14 lg:grid-cols-12">
          <Stagger as="h1" lines={lines} className="text-[clamp(2.375rem,1.3rem+4.5vw,6.5rem)] lg:whitespace-nowrap leading-[1.02] tracking-[-0.02em] lg:col-span-8" />
          <p className="animate-appear max-w-[40ch] text-lead text-white/85 [animation-delay:200ms] lg:col-span-4">{intro}</p>
        </div>
      </div>
      {photo && (
        <div className="shell pb-6 lg:flex lg:justify-end">
          <Frame side="left" className="lg:w-[78%]">
            <Image
              src={photo.src}
              alt={photo.alt}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 74vw, 100vw"
              style={{ objectPosition: photoPosition }}
              className="mono h-[clamp(17rem,44vw,38rem)] w-full object-cover"
            />
          </Frame>
        </div>
      )}
    </header>
  );
}
