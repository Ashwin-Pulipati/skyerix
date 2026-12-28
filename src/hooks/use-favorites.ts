"use client";

import { useSyncExternalStore } from "react";
import { favoritesStore } from "@/stores/favorites-store";

export function useFavorites() {
  return useSyncExternalStore(
    favoritesStore.subscribe,
    favoritesStore.getSnapshot,
    favoritesStore.getServerSnapshot
  );
}
