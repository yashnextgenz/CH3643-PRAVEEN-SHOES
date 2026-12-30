import type { Metadata } from "next";
import { site } from "./site";

type PageMeta = { title: string; description: string; path: string };

/** Unique title, description, canonical and social tags for one page. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: "Praveen Shoes, shoe upper manufacturing in Ambur" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: site.name, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
