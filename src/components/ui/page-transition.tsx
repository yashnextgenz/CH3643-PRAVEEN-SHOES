"use client";

import { m } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Fades pages in after client navigation. The first load is left alone so it paints immediately. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <FadeOnNavigate key={pathname}>{children}</FadeOnNavigate>
  );
}

let hasLoaded = false;

function FadeOnNavigate({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => hasLoaded);
  useEffect(() => {
    hasLoaded = true;
  }, []);
  return (
    <m.div initial={animate ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      {children}
    </m.div>
  );
}
