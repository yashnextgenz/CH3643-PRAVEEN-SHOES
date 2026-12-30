/** A photograph with a thin outline slipped out from behind it. */
export function Frame({ children, className = "", side = "right" }: { children: React.ReactNode; className?: string; side?: "left" | "right" }) {
  return (
    <div className={`relative isolate ${className}`}>
      <div aria-hidden className={`absolute inset-0 -z-10 border border-white/45 translate-y-4 lg:translate-y-6 ${side === "right" ? "translate-x-3 lg:translate-x-6" : "-translate-x-3 lg:-translate-x-6"}`} />
      {children}
    </div>
  );
}
