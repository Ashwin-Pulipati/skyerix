"use client";

import { useSyncExternalStore } from "react";

const SCROLL_THRESHOLD = 50;

const subscribe = (listener: () => void) => {
  window.addEventListener("scroll", listener, { passive: true });
  return () => window.removeEventListener("scroll", listener);
};

export function useIsAtTop(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY < SCROLL_THRESHOLD,
    () => true
  );
}
