import type {
  Coordinates,
  ForecastData,
  GeocodingResponse,
  WeatherData,
} from "@/types/weather";

const FALLBACK_ERROR = "Unable to load weather data. Please try again.";

class WeatherService {
  getCurrentWeather(
    coordinates: Coordinates,
    signal: AbortSignal
  ): Promise<WeatherData> {
    return this.request("/api/weather", { ...coordinates }, signal);
  }

  getForecast(
    coordinates: Coordinates,
    signal: AbortSignal
  ): Promise<ForecastData> {
    return this.request("/api/forecast", { ...coordinates }, signal);
  }

  reverseGeocode(
    coordinates: Coordinates,
    signal: AbortSignal
  ): Promise<GeocodingResponse[]> {
    return this.request("/api/geocode/reverse", { ...coordinates }, signal);
  }

  searchLocations(
    query: string,
    signal: AbortSignal
  ): Promise<GeocodingResponse[]> {
    return this.request("/api/geocode/search", { q: query }, signal);
  }

  private async request<T>(
    path: string,
    params: Record<string, string | number>,
    signal: AbortSignal
  ): Promise<T> {
    const search = new URLSearchParams(
      Object.entries(params).map(([name, value]) => [name, String(value)])
    );
    const response = await fetch(`${path}?${search}`, { signal });

    if (!response.ok) throw new Error(await this.readError(response));
    return response.json() as Promise<T>;
  }

  private async readError(response: Response): Promise<string> {
    const body: unknown = await response.json().catch(() => null);
    return typeof body === "object" &&
      body !== null &&
      "message" in body &&
      typeof body.message === "string"
      ? body.message
      : FALLBACK_ERROR;
  }
}

export const weatherService = new WeatherService();
