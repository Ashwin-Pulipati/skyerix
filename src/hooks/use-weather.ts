"use client";

import {
  queryOptions,
  skipToken,
  useQueries,
  useQuery,
} from "@tanstack/react-query";
import { MIN_QUERY_LENGTH } from "@/lib/search";
import { weatherService } from "@/services/weather-service";
import type { Coordinates } from "@/types/weather";

export function useWeatherQuery(coordinates: Coordinates | null) {
  return useQuery({
    queryKey: ["weather", coordinates],
    queryFn: coordinates
      ? ({ signal }) => weatherService.getCurrentWeather(coordinates, signal)
      : skipToken,
  });
}

const forecastOptions = (coordinates: Coordinates | null) =>
  queryOptions({
    queryKey: ["forecast", coordinates],
    queryFn: coordinates
      ? ({ signal }) => weatherService.getForecast(coordinates, signal)
      : skipToken,
  });

export function useForecastQuery(coordinates: Coordinates | null) {
  return useQuery(forecastOptions(coordinates));
}

export function useForecastQueries(locations: readonly Coordinates[]) {
  return useQueries({
    queries: locations.map(({ lat, lon }) => forecastOptions({ lat, lon })),
  });
}

export function useReverseGeocodeQuery(coordinates: Coordinates | null) {
  return useQuery({
    queryKey: ["reverse-geocode", coordinates],
    queryFn: coordinates
      ? ({ signal }) => weatherService.reverseGeocode(coordinates, signal)
      : skipToken,
    staleTime: Infinity,
  });
}

export function useLocationSearch(query: string) {
  return useQuery({
    queryKey: ["location-search", query],
    queryFn:
      query.length >= MIN_QUERY_LENGTH
        ? ({ signal }) => weatherService.searchLocations(query, signal)
        : skipToken,
    staleTime: Infinity,
  });
}
