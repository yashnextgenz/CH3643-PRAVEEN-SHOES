"use client";

import { AnimatePresence, m } from "framer-motion";
import { Mail, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/logo";
import { navigation, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    menuRef.current?.querySelector("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current || !toggle) return;
      // Keep focus between the close button and the menu links.
      const stops = [toggle, ...menuRef.current.querySelectorAll<HTMLElement>("a")];
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => desktop.matches && setOpen(false);

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white">
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-ink/90 lg:backdrop-blur-md transition-opacity duration-500 ${scrolled && !open ? "opacity-100" : "opacity-0"}`}
      />
      <div className={`shell relative z-10 flex items-center justify-between transition-[height] duration-500 ${scrolled ? "h-18" : "h-22"}`}>
        <Link href="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:mr-auto lg:ml-[clamp(2rem,4vw,5rem)] lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {navigation.map(({ href, label }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block py-2 caps text-[0.75rem] transition-colors duration-300 hover:text-white ${active ? "text-white" : "text-white/75"}`}
                  >
                    {label}
                    <span
                      aria-hidden
                      className={`rule absolute inset-x-0 bottom-1 text-white transition-[clip-path] duration-500 ease-out-soft group-hover:[clip-path:inset(0)] ${active ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="caps inline-flex min-h-11 items-center border border-white/45 px-4 text-[0.75rem] transition-colors duration-300 hover:bg-white hover:text-ink sm:px-6"
          >
            Get in Touch
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="-mr-3 grid size-12 place-items-center lg:hidden"
          >
            {open ? (
              <X aria-hidden strokeWidth={1.25} className="size-6" />
            ) : (
              <span aria-hidden className="grid grid-cols-2 gap-1.5 [&>i]:size-1.5 [&>i]:rounded-full [&>i]:bg-white">
                <i />
                <i />
                <i />
                <i />
              </span>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menuRef}
            id="mobile-menu"
            className="fixed inset-0 overflow-y-auto bg-ink lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.55, ease }}
          >
            <div className="shell flex min-h-full flex-col justify-between gap-10 pt-28 pb-10">
              <nav aria-label="Mobile">
                <ul>
                  {navigation.map(({ href, label }, index) => {
                    const active = isActive(href);
                    return (
                      <m.li
                        key={href}
                        className="border-b border-line"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease, delay: 0.12 + index * 0.05 }}
                      >
                        <Link
                          href={href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between py-3.5 font-display text-[1.75rem] font-light tracking-[-0.01em] uppercase"
                        >
                          {label}
                          {active && <span aria-hidden className="rule w-10 text-white" />}
                        </Link>
                      </m.li>
                    );
                  })}
                </ul>
              </nav>
              <div className="space-y-1 text-fog">
                <a href={site.phone.href} className="flex min-h-11 items-center gap-3">
                  <Phone aria-hidden className="size-4 text-white" /> {site.phone.display}
                </a>
                <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 break-all">
                  <Mail aria-hidden className="size-4 shrink-0 text-white" /> {site.email}
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
