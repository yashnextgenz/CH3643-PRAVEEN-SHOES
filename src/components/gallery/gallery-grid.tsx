"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { galleryCategories, type GalleryCategory, type GalleryItem } from "@/lib/content";

const aspect = { tall: "aspect-[3/4]", wide: "aspect-[3/2]", square: "aspect-square" };
const ease = [0.22, 1, 0.36, 1] as const;

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const visible = filter === "All" ? items : items.filter((item) => item.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter photographs" className="-mx-5 flex gap-7 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {(["All", ...galleryCategories] as const).map((category) => {
          const on = category === filter;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(category)}
              className={`relative min-h-11 shrink-0 caps transition-colors duration-300 hover:text-white ${on ? "text-white" : "text-fog"}`}
            >
              {category}
              <span aria-hidden className={`rule absolute inset-x-0 bottom-0.5 text-white transition-[clip-path] duration-500 ease-out-soft ${on ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`} />
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} photographs shown
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <m.ul
          key={filter}
          className="mt-8 columns-1 gap-3 min-[430px]:columns-2 lg:mt-10 lg:columns-3 lg:gap-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease }}
        >
          {visible.map(({ photo, caption, shape }, index) => (
            <li key={caption} className="mb-3 break-inside-avoid lg:mb-5">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`View larger: ${caption}`}
                className={`group relative block w-full overflow-hidden bg-line ${aspect[shape]}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading={index < 3 ? "eager" : "lazy"}
                  sizes="(min-width: 1024px) 32vw, (min-width: 430px) 48vw, 92vw"
                  placeholder="blur"
                  className="mono object-cover group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent px-4 pt-12 pb-3 text-left text-sm text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {caption}
                </span>
              </button>
            </li>
          ))}
        </m.ul>
      </AnimatePresence>

      {openIndex !== null && <Lightbox items={visible} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />}
    </>
  );
}

type LightboxProps = { items: GalleryItem[]; index: number; onChange: (index: number) => void; onClose: () => void };

/** Uses the native dialog element for the focus trap, Escape key and top layer. */
function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const { photo, caption, category } = items[index];
  const step = useCallback((by: number) => onChange((index + by + items.length) % items.length), [index, items.length, onChange]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const button = "grid size-12 place-items-center rounded-full text-white/80 transition-colors duration-300 hover:bg-white hover:text-ink";

  return (
    <dialog
      ref={dialogRef}
      aria-label={caption}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const moved = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between py-2 pr-2 pl-5 sm:pr-5 sm:pl-8">
          <p className="text-sm text-fog">
            {index + 1} of {items.length}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className={button}>
            <X aria-hidden className="size-6" />
          </button>
        </div>
        <div className="relative min-h-0 flex-1" onClick={(event) => event.target === event.currentTarget && onClose()}>
          <m.div key={caption} className="pointer-events-none absolute inset-0 sm:inset-x-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" quality={80} loading="eager" className="object-contain" />
          </m.div>
        </div>
        <div className="flex items-center justify-between gap-4 py-3 pr-2 pl-5 sm:px-8">
          <p>
            <span className="font-display font-medium">{caption}</span>
            <span className="block text-sm text-fog">{category}</span>
          </p>
          <div className="flex">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className={button}>
              <ChevronLeft aria-hidden className="size-7" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className={button}>
              <ChevronRight aria-hidden className="size-7" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
