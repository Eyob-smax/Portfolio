import { useEffect, useRef, useState } from "react";

/** True once the element has been scrolled well into view, and from then on. */
export function useLit<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || lit) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setLit(true),
      { rootMargin: "0px 0px -38% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [lit]);
  return [ref, lit] as const;
}
