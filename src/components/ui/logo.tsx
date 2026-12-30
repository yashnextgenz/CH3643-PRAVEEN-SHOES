/** The company's PS monogram, traced from their printed logo. */
export const logoPaths = [
  "M208 103H600C722 103 798 186 798 300C798 414 716 497 600 497C550 497 505 485 467 459C565 462 635 385 635 278C635 196 592 141 530 141H437V205C382 200 330 202 283 212V168C283 126 256 109 208 107Z",
  "M558 243L545 382C530 312 468 268 385 268C308 268 252 308 252 362C252 400 280 422 325 450L495 553C570 598 607 642 607 722C607 870 500 955 345 955C260 955 180 940 113 903C107 840 120 780 148 728C162 860 240 917 345 917C432 917 497 878 497 812C497 765 462 732 405 692L230 580C172 543 137 498 137 430C137 340 190 268 290 242C340 230 400 232 440 236Z",
  "M432 303V487L318 413C295 397 285 385 285 365C285 325 330 303 380 303Z",
  "M270 647L390 722C430 748 450 770 462 793H190C244 785 270 760 270 700Z",
];

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="110 100 690 857" width="69" height="86" aria-hidden className={`shrink-0 fill-brand ${className}`}>
      {logoPaths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-11 w-auto sm:h-12" />
      <span className="flex flex-col font-display leading-none uppercase">
        <span className="text-lg font-medium tracking-[0.06em] sm:text-xl">Praveen</span>{" "}
        {/* Tracked out to the width of the line above. */}
        <span className="mt-1.5 text-[0.625rem] font-normal tracking-[0.82em] text-white/80 sm:text-[0.6875rem]">Shoes</span>
      </span>
    </span>
  );
}
