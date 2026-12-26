import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

const REQUESTS = 20;
/** The replay runs slower than the real thing, so it can be followed. */
const SLOW_MOTION = 3;

type Outcome = "waiting" | "booked" | "refused";
interface Result {
  at: number;
  outcome: Outcome;
}

/**
 * Works out how 20 requests for one slot end.
 *
 * Each request reads the slot, then writes its booking a moment later. Without
 * a lock, everyone who reads before the first write sees a free slot and books
 * it. With one, requests go through one at a time.
 */
function race(locked: boolean): Result[] {
  const requests = Array.from({ length: REQUESTS }, () => {
    const read = Math.random() * 220;
    return { read, write: read + 60 + Math.random() * 120 };
  });

  if (locked) {
    const queue = requests
      .map((r, i) => ({ ...r, i }))
      .sort((a, b) => a.read - b.read);
    const results: Result[] = [];
    let free = queue[0].write;
    queue.forEach(({ i }, place) => {
      results[i] = { at: free, outcome: place === 0 ? "booked" : "refused" };
      free += 22;
    });
    return results;
  }

  const firstWrite = Math.min(...requests.map((r) => r.write));
  return requests.map(({ read, write }) =>
    read < firstWrite
      ? { at: write, outcome: "booked" }
      : { at: read + 40, outcome: "refused" }
  );
}

const settled = (locked: boolean) => race(locked).map((r) => r.outcome);

export default function BookingRace() {
  const [locked, setLocked] = useState(true);
  const [outcomes, setOutcomes] = useState<Outcome[]>(() => settled(true));
  const timers = useRef<number[]>([]);

  const clear = () => timers.current.forEach((t) => window.clearTimeout(t));
  useEffect(() => clear, []);

  const run = (withLock: boolean) => {
    clear();
    setLocked(withLock);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOutcomes(settled(withLock));
      return;
    }
    setOutcomes(Array<Outcome>(REQUESTS).fill("waiting"));
    timers.current = race(withLock).map(({ at, outcome }, i) =>
      window.setTimeout(
        () => setOutcomes((all) => all.map((o, j) => (j === i ? outcome : o))),
        at * SLOW_MOTION
      )
    );
  };

  const booked = outcomes.filter((o) => o === "booked").length;
  const running = outcomes.includes("waiting");
  const summary = running
    ? "20 people press Book at the same moment…"
    : booked === 1
      ? "1 person has the viewing. 19 are told it is taken."
      : `${booked} people were promised the same viewing.`;

  return (
    <figure className="rounded-2xl bg-paper p-5 text-ink sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="text-xl font-bold">One viewing, 20 people</h2>
        <p className="text-muted">Tuesday, 10:00</p>
      </div>

      <div
        role="group"
        aria-label="How the database handles it"
        className="mt-4 grid grid-cols-2 rounded-xl border border-line p-1 text-[0.95rem]"
      >
        {[true, false].map((value) => (
          <button
            key={String(value)}
            type="button"
            aria-pressed={locked === value}
            onClick={() => run(value)}
            className={`min-h-11 rounded-lg px-2 font-semibold transition-colors ${
              locked === value ? "bg-taxi text-white" : "text-muted hover:text-ink"
            }`}
          >
            {value ? "With a lock" : "Without a lock"}
          </button>
        ))}
      </div>

      <ol className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2" aria-hidden="true">
        {outcomes.map((outcome, i) => (
          <li
            key={i}
            className={`grid h-11 place-items-center rounded-lg text-[0.8rem] font-semibold transition-colors duration-200 sm:h-13 sm:text-sm ${
              outcome === "booked"
                ? "bg-daisy text-night"
                : outcome === "refused"
                  ? "border border-line text-muted"
                  : "animate-pulse bg-taxi/20"
            }`}
          >
            {outcome === "booked" ? "Booked" : outcome === "refused" ? "Taken" : ""}
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="min-w-0 flex-1 basis-56 font-semibold">
          {summary}
        </p>
        <button
          type="button"
          onClick={() => run(locked)}
          disabled={running}
          className="btn bg-night text-white hover:bg-taxi-deep disabled:opacity-60 dark:bg-white dark:text-night dark:hover:bg-daisy"
        >
          Run it again
        </button>
      </div>
      <figcaption className="mt-4 border-t border-line pt-3 text-[0.9rem] text-muted">
        A slowed-down simulation of a clash I solved in the{" "}
        <Link className="text-link underline" to="/projects/propily-viewing-scheduler">
          Propily scheduler
        </Link>
        .
      </figcaption>
    </figure>
  );
}
