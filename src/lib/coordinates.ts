import type { Coordinates } from "@/types/weather";

function parseDegrees(value: string | null, limit: number): number | null {
  if (!value?.trim()) return null;
  const degrees = Number(value);
  return Number.isFinite(degrees) && Math.abs(degrees) <= limit
    ? degrees
    : null;
}

export function parseCoordinates(params: {
  get(name: string): string | null;
}): Coordinates | null {
  const lat = parseDegrees(params.get("lat"), 90);
  const lon = parseDegrees(params.get("lon"), 180);
  return lat === null || lon === null ? null : { lat, lon };
}

export function toCoordinatesId({ lat, lon }: Coordinates): string {
  return `${lat}-${lon}`;
}
