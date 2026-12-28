import type { Coordinates, Place } from "@/types/weather";

export type SavedPlace = Coordinates & Place & { id: string };

export function isSavedPlace(value: unknown): value is SavedPlace {
  if (typeof value !== "object" || value === null) return false;
  const place = value as Record<string, unknown>;
  return (
    typeof place.id === "string" &&
    typeof place.name === "string" &&
    Number.isFinite(place.lat) &&
    Number.isFinite(place.lon)
  );
}
