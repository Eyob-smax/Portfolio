import { useState } from "react";
import { toggleLights, useLights } from "@/lib/lights";

/** A lamp on a cord. Pulling it switches the lights of the whole page. */
export default function PullCord() {
  const on = useLights();
  const [pulled, setPulled] = useState(false);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Page lights"
      onClick={(event) => {
        const cord = event.currentTarget;
        setPulled(true);
        window.setTimeout(() => {
          setPulled(false);
          toggleLights(cord);
        }, 160);
      }}
      className="absolute top-0 right-[max(5vw,1.25rem)] z-10 flex w-20 flex-col items-center"
    >
      <span className="h-8 w-1 bg-teal-deep lg:h-12" />
      <svg viewBox="0 0 80 58" className="w-20" aria-hidden="true">
        <circle cx="40" cy="42" r="26" className={`fill-lamp transition-opacity duration-500 ${on ? "opacity-30" : "opacity-0"}`} />
        <circle cx="40" cy="42" r="11" strokeWidth="3" className={`stroke-teal-deep transition-colors ${on ? "fill-lamp" : "fill-paper"}`} />
        <path d="M30 6h20l18 34H12Z" strokeWidth="3" strokeLinejoin="round" className="fill-teal-soft stroke-teal-deep" />
      </svg>
      <span className={`flex flex-col items-center transition-transform duration-150 ${pulled ? "translate-y-4" : ""}`}>
        <span className="-mt-2 h-12 w-0.5 bg-teal-deep lg:h-16" />
        <span className="size-4 rounded-full bg-teal" />
        <span className="mt-1.5 text-[0.9rem] font-semibold">Pull</span>
      </span>
    </button>
  );
}
