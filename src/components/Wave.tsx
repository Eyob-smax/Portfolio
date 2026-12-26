import { Pause, Play } from "lucide-react";
import { useState } from "react";

/** The outline of a spoken phrase, as heights between 0 and 1. */
const SHAPE = [0.2, 0.38, 0.65, 0.45, 0.85, 0.6, 1, 0.72, 0.4, 0.78, 0.52, 0.92, 0.66, 0.34, 0.6, 0.86, 0.46, 0.26, 0.52, 0.34, 0.2, 0.3];

/** A sound wave. Each bar keeps its own time, as in a real recording. */
export function Wave({ playing, bars = SHAPE.length, seed = 1 }: { playing: boolean; bars?: number; seed?: number }) {
  return (
    <span className="flex h-9 items-center gap-0.5 sm:gap-1" aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="w-[3px] animate-voice rounded-full sm:w-1 bg-teal-soft"
          style={{
            height: `${SHAPE[(i * seed) % SHAPE.length] * 100}%`,
            animationDuration: `${360 + ((i * 7 * seed) % 9) * 55}ms`,
            animationDelay: `-${(i * 137) % 900}ms`,
            animationPlayState: playing ? "running" : "paused",
          }}
        />
      ))}
    </span>
  );
}

export function VoiceNote({ label }: { label: string }) {
  const [playing, setPlaying] = useState(true);
  return (
    <span className="flex items-center gap-3">
      <button
        type="button"
        aria-label={`${playing ? "Pause" : "Play"} the ${label}`}
        onClick={() => setPlaying(!playing)}
        className="grid size-11 shrink-0 place-items-center rounded-full bg-teal text-white hover:bg-press"
      >
        {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
      </button>
      <Wave playing={playing} />
    </span>
  );
}
