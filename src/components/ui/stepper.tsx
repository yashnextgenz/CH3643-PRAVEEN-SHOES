import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = { index: number; count: number; onStep: (by: 1 | -1) => void; previous: string; next: string; className?: string };

/** Round previous/next buttons with a counter. */
export function Stepper({ index, count, onStep, previous, next, className = "" }: Props) {
  const button = "grid size-12 place-items-center rounded-full border border-white/45 transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button type="button" aria-label={previous} onClick={() => onStep(-1)} className={button}>
        <ChevronLeft aria-hidden strokeWidth={1.25} className="size-5" />
      </button>
      <button type="button" aria-label={next} onClick={() => onStep(1)} className={button}>
        <ChevronRight aria-hidden strokeWidth={1.25} className="size-5" />
      </button>
      <span aria-hidden className="ml-3 font-display text-sm font-light tabular-nums">
        {String(index + 1).padStart(3, "0")}/{count}
      </span>
    </div>
  );
}
