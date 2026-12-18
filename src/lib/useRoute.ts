import { useMemo, useSyncExternalStore } from "react";

export type Route =
  | { name: "home" }
  | { name: "blog" }
  | { name: "post"; slug: string };

export function parseRoute(hash: string): Route {
  const match = hash.match(/^#\/blog(?:\/([^/?#]+))?\/?$/);
  if (!match) return { name: "home" };
  return match[1] ? { name: "post", slug: decodeURIComponent(match[1]) } : { name: "blog" };
}

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  return useMemo(() => parseRoute(hash), [hash]);
}
