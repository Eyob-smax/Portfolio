import { useEffect, useRef, type ReactNode } from "react";

/** Pixels per second: one per frame on a 60 Hz screen, so the movement stays even. */
const SPEED = 60;
/** How long a row waits after a finger lets go. */
const REST = 2500;

interface LoopProps {
  label: string;
  /** Moves to the right instead of the left. */
  backwards?: boolean;
  paused: boolean;
  /** Draws every item. Called twice; the copy is hidden from keyboards and screen readers. */
  children: (copy: boolean) => ReactNode;
}

/** A row that moves on its own and never ends. It is a real scroller, so swiping works too. */
export default function Loop({ label, backwards = false, paused, children }: LoopProps) {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const half = () => (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovered = false;
    let focused = el.contains(document.activeElement);
    let touched = 0;
    let visible = false;
    let frame = 0;
    let last = 0;
    if (backwards && el.scrollLeft === 0) el.scrollLeft = half();
    let x = el.scrollLeft;

    const tick = (now: number) => {
      const seconds = Math.min(now - last, 50) / 1000;
      last = now;
      if (hovered || focused || now < touched || paused || still.matches) {
        x = el.scrollLeft;
      } else {
        const length = half();
        x = (x + (backwards ? -SPEED : SPEED) * seconds + length) % length;
        el.scrollLeft = x;
      }
      frame = requestAnimationFrame(tick);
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
    on("pointerenter", (e) => (hovered = e.pointerType === "mouse"));
    on("pointerleave", () => (hovered = false));
    on("focusin", (e) => (focused = (e.target as HTMLElement).matches(":focus-visible")));
    on("focusout", () => (focused = false));
    on("touchstart", () => (touched = Infinity));
    on("touchend", () => (touched = performance.now() + REST));
    on("touchcancel", () => (touched = performance.now() + REST));
    // Swiping past either end carries on from the other copy.
    on("scroll", () => {
      const length = half();
      if (el.scrollLeft >= length + 1) el.scrollLeft -= length;
      else if (el.scrollLeft <= 0 && (hovered || touched > performance.now())) el.scrollLeft += length;
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      events.abort();
    };
  }, [backwards, paused]);

  return (
    <div
      ref={row}
      role="group"
      aria-label={label}
      className="no-scrollbar relative flex overflow-x-auto pb-4 overscroll-x-contain [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)]"
    >
      <ul className="flex shrink-0">{children(false)}</ul>
      <ul className="flex shrink-0" aria-hidden="true">
        {children(true)}
      </ul>
    </div>
  );
}
