import { useEffect, useRef, type ReactNode } from "react";

/** Pixels per second: one per frame on a 60 Hz screen, so the movement stays even. */
const SPEED = 60;
/** How long a row waits at either end, and after a finger lets go. */
const REST = 2000;

interface GlideProps {
  label: string;
  paused: boolean;
  children: ReactNode;
}

/** A row that glides from its first item to its last and back again. It is a real scroller, so swiping works too. */
export default function Glide({ label, paused, children }: GlideProps) {
  const row = useRef<HTMLDivElement>(null);
  const direction = useRef(1);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovered = el.matches(":hover");
    let focused = false;
    let visible = false;
    let waitUntil = performance.now() + REST;
    let frame = 0;
    let last = 0;
    let x = el.scrollLeft;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const seconds = Math.min(now - last, 50) / 1000;
      last = now;
      if (hovered || focused || paused || still.matches || now < waitUntil) {
        x = el.scrollLeft;
        return;
      }
      const end = el.scrollWidth - el.clientWidth;
      x = Math.min(Math.max(x + direction.current * SPEED * seconds, 0), end);
      el.scrollLeft = x;
      if (x === 0 || x === end) {
        direction.current = x === 0 ? 1 : -1;
        waitUntil = now + REST;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      last = performance.now();
      if (visible) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);

    const events = new AbortController();
    const on = <K extends keyof HTMLElementEventMap>(type: K, run: (e: HTMLElementEventMap[K]) => void) =>
      el.addEventListener(type, run, { signal: events.signal, passive: true });
    const release = () => (waitUntil = performance.now() + REST);
    on("pointerenter", (e) => (hovered = e.pointerType === "mouse"));
    on("pointerleave", () => (hovered = false));
    on("focusin", (e) => (focused = (e.target as HTMLElement).matches(":focus-visible")));
    on("focusout", () => (focused = false));
    on("touchstart", () => (waitUntil = Infinity));
    on("touchend", release);
    on("touchcancel", release);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      events.abort();
    };
  }, [paused]);

  return (
    <div className="relative [mask-image:linear-gradient(to_right,transparent,#000_4%,#000_96%,transparent)] before:absolute before:inset-x-0 before:top-2 before:h-0.75 before:bg-teal-soft">
      <div ref={row} role="group" aria-label={label} className="no-scrollbar relative overflow-x-auto overscroll-x-contain pb-4">
        {/* Lines the first and last card up with the rest of the page. */}
        <ul className="flex w-max px-[calc((100vw-min(100vw,77.5rem))/2+max(5vw,1.25rem)-0.75rem)]">{children}</ul>
      </div>
    </div>
  );
}
