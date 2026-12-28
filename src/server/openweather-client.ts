import "server-only";

import type {
  Coordinates,
  ForecastData,
  GeocodingResponse,
  WeatherData,
} from "@/types/weather";

const BASE_URL = "https://api.openweathermap.org";
const REQUEST_TIMEOUT_MS = 10_000;
export const WEATHER_TTL_SECONDS = 60;
export const GEOCODING_TTL_SECONDS = 86_400;

export class OpenWeatherError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = "OpenWeatherError";
  }
}

class OpenWeatherClient {
  getCurrentWeather({ lat, lon }: Coordinates): Promise<WeatherData> {
    return this.request(
      "/data/2.5/weather",
      { lat, lon, units: "metric" },
      WEATHER_TTL_SECONDS
    );
  }

  getForecast({ lat, lon }: Coordinates): Promise<ForecastData> {
    return this.request(
      "/data/2.5/forecast",
      { lat, lon, units: "metric" },
      WEATHER_TTL_SECONDS
    );
  }

  reverseGeocode({ lat, lon }: Coordinates): Promise<GeocodingResponse[]> {
    return this.requestLocations(
      "/geo/1.0/reverse",
      { lat, lon, limit: 1 }
    );
  }

  searchLocations(query: string): Promise<GeocodingResponse[]> {
    return this.requestLocations(
      "/geo/1.0/direct",
      { q: query, limit: 5 }
    );
  }

  private get apiKey(): string {
    const key =
      process.env.OPENWEATHER_API_KEY ??
      process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
    if (!key) {
      throw new OpenWeatherError("Weather service is not configured.", 500);
    }
    return key;
  }

  private async requestLocations(
    path: string,
    params: Record<string, string | number>
  ): Promise<GeocodingResponse[]> {
    const locations = await this.request<GeocodingResponse[]>(
      path,
      params,
      GEOCODING_TTL_SECONDS
    );
    return locations.map(({ name, state, country, lat, lon }) => ({
      name,
      state,
      country,
      lat,
      lon,
    }));
  }

  private async request<T>(
    path: string,
    params: Record<string, string | number>,
    revalidate: number
  ): Promise<T> {
    const url = new URL(path, BASE_URL);
    for (const [name, value] of Object.entries(params)) {
      url.searchParams.set(name, String(value));
    }
    url.searchParams.set("appid", this.apiKey);

    const response = await fetch(url, {
      next: { revalidate },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) throw this.toError(response.status);
    return response.json() as Promise<T>;
  }

  private toError(status: number): OpenWeatherError {
    switch (status) {
      case 404:
        return new OpenWeatherError("No weather data for this location.", 404);
      case 429:
        return new OpenWeatherError(
          "Too many requests. Please try again shortly.",
          429
        );
      default:
        return new OpenWeatherError(
          "The weather service is unavailable right now.",
          502
        );
    }
  }
}

export const openWeatherClient = new OpenWeatherClient();
