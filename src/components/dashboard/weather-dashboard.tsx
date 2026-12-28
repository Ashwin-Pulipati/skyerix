"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { LocationRequired } from "@/components/dashboard/location-required";
import { WeatherError } from "@/components/dashboard/weather-error";
import { FavoriteCities } from "@/components/favorites/favorite-cities";
import { useWeatherData } from "@/hooks/use-weather-data";
import { parseCoordinates } from "@/lib/coordinates";
import { DASHBOARD_PATH } from "@/lib/routes";
import type { Place } from "@/types/weather";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const location = parseCoordinates(searchParams);
  const {
    weatherData,
    forecastData,
    locationData,
    locationError,
    weatherError,
    isLocating,
    isFetching,
    locate,
    refresh,
  } = useWeatherData(location);

  const handleRefresh = async () => {
    if (!(await refresh())) toast.error("Could not refresh the weather.");
  };

  const handleCurrentLocation = async () => {
    if (location) {
      router.push(DASHBOARD_PATH);
      return;
    }
    const { error } = await locate();
    if (error) toast.error(error.message);
  };

  if (weatherData && forecastData) {
    const place: Place = {
      name:
        (location && searchParams.get("city")) ||
        locationData?.name ||
        weatherData.name ||
        "Selected location",
      state: locationData?.state,
      country: locationData?.country ?? weatherData.sys.country,
    };

    return (
      <DashboardView
        weatherData={weatherData}
        forecastData={forecastData}
        place={place}
        isRefreshing={isFetching || isLocating}
        onRefresh={handleRefresh}
        onCurrentLocation={handleCurrentLocation}
      />
    );
  }

  if (locationError && !isLocating) {
    return (
      <LocationRequired
        message={locationError.message}
        onEnableLocation={() => void locate()}
      />
    );
  }

  if (weatherError && !isFetching) {
    return (
      <WeatherError
        message={weatherError.message}
        onRetry={() => void refresh()}
      />
    );
  }

  return <DashboardSkeleton />;
}

export function WeatherDashboard() {
  return (
    <div className="space-y-6">
      <FavoriteCities />
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
