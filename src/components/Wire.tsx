import { useEffect, useRef, useState, type CSSProperties } from "react";

type Point = [x: number, y: number];

const GRID = 24;
const CORNER = 12;
/** Below this width the chapters stack, and the wire runs down the left edge. */
const TWO_COLUMNS = 1024;
const GUTTER = 28;
/** How far down the screen the live end of the wire sits. */
const REACH = 0.62;
/** One charge travels along each stretch of about this many pixels. */
const CHARGE_EVERY = 520;

const snap = (n: number) => Math.round(n / GRID) * GRID;

/** Joins the elements marked `data-wire`, turning only in the gaps between chapters. */
function route(root: HTMLElement): Point[] {
  const origin = root.getBoundingClientRect();
  const stops = [...root.querySelectorAll<HTMLElement>("[data-wire]")].map((el) => {
    const box = el.getBoundingClientRect();
    return {
      x: snap(box.left + box.width / 2 - origin.left),
      top: box.top - origin.top,
      bottom: box.bottom - origin.top,
    };
  });
  if (stops.length < 2) return [];
  const last = stops[stops.length - 1];
  if (origin.width < TWO_COLUMNS) {
    // Below the introduction, whose text fills the whole width.
    const start = root.querySelector("ol")?.offsetTop ?? stops[1].top;
    return [
      [GUTTER, start + 2 * GRID],
      [GUTTER, last.bottom],
    ];
  }
  const points: Point[] = [[stops[0].x, stops[0].bottom - GRID]];
  stops.slice(1).forEach((stop, i) => {
    const from = stops[i];
    const turn = snap((from.bottom + stop.top) / 2);
    if (from.x !== stop.x) points.push([from.x, turn], [stop.x, turn]);
    points.push([stop.x, stop.top + GRID]);
    if (stop !== last) points.push([stop.x, stop.bottom - GRID]);
  });
  return points;
}

function draw(points: Point[]): string {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${y}`;
      const next = points[i + 1];
      const [px, py] = points[i - 1];
      if (!next || (px === x) === (next[0] === x)) return `L${x} ${y}`;
      const back: Point = [x - Math.sign(x - px) * CORNER, y - Math.sign(y - py) * CORNER];
      const on: Point = [x + Math.sign(next[0] - x) * CORNER, y + Math.sign(next[1] - y) * CORNER];
      return `L${back[0]} ${back[1]}Q${x} ${y} ${on[0]} ${on[1]}`;
    })
    .join("");
}

const distance = ([ax, ay]: Point, [bx, by]: Point) => Math.abs(ax - bx) + Math.abs(ay - by);
const measure = (points: Point[]) =>
  points.slice(1).reduce((sum, p, i) => sum + distance(points[i], p), 0);

/** Length of wire above a given height. */
function lengthTo(points: Point[], y: number): number {
  let length = 0;
  for (let i = 1; i < points.length; i++) {
    const [from, to] = [points[i - 1], points[i]];
    if (to[1] <= y) length += distance(from, to);
    else return length + Math.max(0, y - from[1]);
  }
  return length;
}

/** The wire that runs through the story and goes live as the reader scrolls. */
export default function Wire() {
  const svg = useRef<SVGSVGElement>(null);
  const reach = useRef<HTMLDivElement>(null);
  const spark = useRef<HTMLSpanElement>(null);
  const live = useRef<SVGPathElement>(null);
  const [points, setPoints] = useState<Point[]>([]);
  const total = measure(points);

  useEffect(() => {
    const root = svg.current?.parentElement;
    if (!root) return;
    const observer = new ResizeObserver(() => setPoints(route(root)));
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = svg.current?.parentElement;
    if (!root || points.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.innerHeight * REACH - root.getBoundingClientRect().top;
      const length = lengthTo(points, y);
      const all = measure(points);
      live.current?.style.setProperty("stroke-dashoffset", String(all - length));
      spark.current?.style.setProperty("offset-distance", `${(length / all) * 100}%`);
      reach.current?.style.setProperty("height", `${Math.max(0, y)}px`);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [points]);

  const path = draw(points);
  const legs = Math.round(total / CHARGE_EVERY);
  const ride = { offsetPath: `path("${path}")`, offsetRotate: "0deg" };
  return (
    <>
    <svg
      ref={svg}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
      fill="none"
      strokeWidth={4}
      strokeLinecap="round"
    >
      <path d={path} className="stroke-line" />
      <path
        ref={live}
        d={path}
        pathLength={total || 1}
        strokeDasharray={total || 1}
        strokeDashoffset={total || 1}
        className="stroke-teal-soft transition-[stroke-dashoffset] duration-500 ease-out"
      />
    </svg>
      {points.length > 0 && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 motion-reduce:hidden">
          <div ref={reach} className="absolute inset-x-0 top-0 overflow-hidden">
            {Array.from({ length: legs }, (_, i) => (
              <span
                key={i}
                className="absolute top-0 left-0 size-2 animate-charge rounded-full bg-lamp"
                style={
                  {
                    ...ride,
                    "--from": `${(i / legs) * 100}%`,
                    "--to": `${((i + 1) / legs) * 100}%`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <span
            ref={spark}
            className="absolute top-0 left-0 size-5 rounded-full border-4 border-teal-soft bg-lamp shadow-[0_0_0_8px_rgb(255_207_92/0.3)] transition-[offset-distance] duration-500 ease-out"
            style={ride}
          />
        </div>
      )}
    </>
  );
}
