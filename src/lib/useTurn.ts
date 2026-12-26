import { useEffect, useState } from "react";

/** Steps through `count` items while running, and stays put for readers who prefer less motion. */
export function useTurn(count: number, running: boolean, every: number): number {
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setTurn((t) => (t + 1) % count), every);
    return () => window.clearInterval(timer);
  }, [count, running, every]);
  return turn;
}
