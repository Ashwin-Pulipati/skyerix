const COMPASS_POINTS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] as const;

export function formatTemperature(value: number): string {
  return `${Math.round(value)}°`;
}

export function describeWind(speed: number): string {
  if (speed < 1.6) return "calm";
  if (speed < 5.5) return "light wind";
  if (speed < 10.8) return "moderate wind";
  return "strong wind";
}

export function formatWindDirection(degrees: number): string {
  const normalized = ((degrees % 360) + 360) % 360;
  const point = COMPASS_POINTS[Math.round(normalized / 45) % 8];
  return `${point} (${degrees}°)`;
}

export function formatPlace({
  name,
  state,
  country,
}: {
  name: string;
  state?: string;
  country?: string;
}): string {
  return [name, state, country].filter(Boolean).join(", ");
}
