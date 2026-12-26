import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const KEY = "lights";
const listeners = new Set<() => void>();
const root = document.documentElement;

const isOn = () => root.dataset.lights !== "off";

/** Restores the reader's last choice. Runs before the first paint. */
export function restoreLights() {
  try {
    if (localStorage.getItem(KEY) === "off") root.dataset.lights = "off";
  } catch {
    // Storage can be blocked; the lights then start on.
  }
}

function apply() {
  root.dataset.lights = isOn() ? "off" : "on";
  try {
    localStorage.setItem(KEY, root.dataset.lights);
  } catch {
    // Not remembered, but still switched.
  }
  flushSync(() => listeners.forEach((notify) => notify()));
}

/** Switches the page lights, opening the new look out from the control used. */
export function toggleLights(from: HTMLElement) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) return apply();
  const box = from.getBoundingClientRect();
  root.style.setProperty("--lamp-x", `${box.left + box.width / 2}px`);
  root.style.setProperty("--lamp-y", `${box.bottom}px`);
  document.startViewTransition(apply);
}

export function useLights(): boolean {
  return useSyncExternalStore((notify) => {
    listeners.add(notify);
    return () => listeners.delete(notify);
  }, isOn);
}
