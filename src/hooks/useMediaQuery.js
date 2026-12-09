import { useEffect, useState } from "react";

/**
 * Subscribes to a CSS media query.
 *
 * The initial value is read synchronously during the first render rather than
 * in an effect, so the correct layout paints immediately instead of flashing
 * the wrong one. Guarded for environments without `matchMedia`.
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;

    const mql = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);

    // Re-sync in case the viewport changed between render and effect.
    setMatches(mql.matches);
    mql.addEventListener("change", onChange);

    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/**
 * The homepage grid needs roughly 1024px to stay legible, so anything narrower
 * (phones and most tablets) gets the purpose-built mobile layout.
 */
export function useIsMobile() {
  return !useMediaQuery("(min-width: 1024px)");
}
