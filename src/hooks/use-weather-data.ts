"use client";

import { useGeolocation } from "@/hooks/use-geolocation";
import {
  useForecastQuery,
  useReverseGeocodeQuery,
  useWeatherQuery,
} from "@/hooks/use-weather";
import type { Coordinates } from "@/types/weather";

export function useWeatherData(location: Coordinates | null) {
  const geolocation = useGeolocation(!location);
  const coordinates = location ?? geolocation.data ?? null;

  const weather = useWeatherQuery(coordinates);
  const forecast = useForecastQuery(coordinates);
  const reverseGeocode = useReverseGeocodeQuery(coordinates);

  const refresh = async (): Promise<boolean> => {
    const results = await Promise.all([weather.refetch(), forecast.refetch()]);
    return results.every((result) => result.isSuccess);
  };

  return {
    weatherData: weather.data,
    forecastData: forecast.data,
    locationData: reverseGeocode.data?.[0],
    locationError: coordinates ? null : geolocation.error,
    weatherError: weather.error ?? forecast.error,
    isLocating: geolocation.isFetching,
    isFetching: weather.isFetching || forecast.isFetching,
    locate: geolocation.refetch,
    refresh,
  };
}
