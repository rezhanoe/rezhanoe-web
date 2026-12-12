// Handwritten margin note with a drawn arrow, like a pen note on the page. Decorative only.
const arrows = {
  // curls down and to the right, toward what sits below
  down: { viewBox: "0 0 40 36", d: "M4 3c2 12 8 22 26 26", head: "M22 23l8 6-9 4" },
  // a short, slightly lifted stroke with an open head; "left" is the same arrow mirrored
  right: { viewBox: "0 0 40 16", d: "M3 10C13 6 24 5.5 35 8", head: "M29 3.5l6 4.5-7 3.5" },
  left: { viewBox: "0 0 40 16", d: "M3 10C13 6 24 5.5 35 8", head: "M29 3.5l6 4.5-7 3.5" },
};

export function Scribble({ children, arrow, className = "" }: { children: React.ReactNode; arrow: keyof typeof arrows; className?: string }) {
  const a = arrows[arrow];
  const svg = (
    <svg viewBox={a.viewBox} className={{ down: "mt-3 ml-14 h-8 w-9", left: "h-4 w-9 -scale-x-100", right: "h-4 w-10" }[arrow]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={a.d} />
      <path d={a.head} />
    </svg>
  );
  return (
    <span className={`pointer-events-none flex font-hand text-2xl leading-none text-sky-700 select-none dark:text-sky-300 ${{ down: "flex-col", left: "flex-row-reverse items-center gap-1", right: "items-center gap-1" }[arrow]} ${className}`} aria-hidden>
      <span className="-rotate-3">{children}</span>
      {svg}
    </span>
  );
}
