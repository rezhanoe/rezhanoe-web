"use client";

import { useEffect, useRef, useState } from "react";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// "11+ yrs" counts 0 → 11 once, the first time it scrolls into view. Server HTML has the final value.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);
  useEffect(() => {
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    const el = ref.current;
    if (!m || !el || still()) return;
    const [, pre, num, post] = m;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1200);
        setText(`${pre}${Math.round(Number(num) * (1 - (1 - p) ** 3))}${post}`);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref} className="tabular-nums">{text}</span>;
}

// Amber line over the timeline that fills as the list passes the middle of the screen.
export function TimelineFill() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const line = ref.current;
    const list = line?.parentElement;
    if (!line || !list) return;
    const update = () => {
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      line.style.transform = `scaleY(${still() ? 1 : p})`;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return <span ref={ref} aria-hidden className="pointer-events-none absolute top-2 bottom-2 left-[11px] w-0.5 rounded-full origin-top scale-y-0 bg-linear-to-b from-accent to-accent-2" />;
}

// Soft amber light that follows the pointer over any [data-spotlight] element.
export function Spotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return null;
}
