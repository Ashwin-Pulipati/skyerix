import type { Coordinates } from "@/types/weather";

export const DASHBOARD_PATH = "/weather-dashboard";

export function buildCityHref({
  lat,
  lon,
  name,
}: Coordinates & { name: string }): string {
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lon),
    city: name,
  });
  return `${DASHBOARD_PATH}?${params}`;
}
