"use client";

import { useSyncExternalStore } from "react";
import { searchHistoryStore } from "@/stores/search-history-store";

export function useSearchHistory() {
  return useSyncExternalStore(
    searchHistoryStore.subscribe,
    searchHistoryStore.getSnapshot,
    searchHistoryStore.getServerSnapshot
  );
}
