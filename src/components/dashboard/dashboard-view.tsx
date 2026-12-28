import { MapPin, RefreshCw } from "lucide-react";
import { CurrentWeather } from "@/components/current-weather";
import { FavoriteButton } from "@/components/favorites/favorite-button";
import { FiveDayWeatherForecast } from "@/components/five-day-weather-forecast";
import { HourlyWeather } from "@/components/hourly-weather";
import { IconAction } from "@/components/icon-action";
import { Reveal } from "@/components/motion/reveal";
import { ActivitySection } from "@/components/planner/activity-section";
import { WeatherDetails } from "@/components/weather-details";
import { ForecastSummary } from "@/lib/forecast-summary";
import { cn } from "@/lib/utils";
import type { ForecastData, Place, WeatherData } from "@/types/weather";

interface DashboardViewProps {
  readonly weatherData: WeatherData;
  readonly forecastData: ForecastData;
  readonly place: Place;
  readonly isRefreshing: boolean;
  readonly onRefresh: () => void;
  readonly onCurrentLocation: () => void;
}

export function DashboardView({
  weatherData,
  forecastData,
  place,
  isRefreshing,
  onRefresh,
  onCurrentLocation,
}: DashboardViewProps) {
  const summary = new ForecastSummary(forecastData, weatherData.dt);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="min-w-0 truncate font-display text-2xl font-bold tracking-tight">
          {place.name}
        </h1>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <FavoriteButton coordinates={weatherData.coord} place={place} />
          <IconAction label="Use current location" onClick={onCurrentLocation}>
            <MapPin className="size-5" aria-hidden="true" />
          </IconAction>
          <IconAction
            label={isRefreshing ? "Refreshing…" : "Refresh weather"}
            aria-disabled={isRefreshing}
            onClick={isRefreshing ? undefined : onRefresh}
          >
            <RefreshCw
              className={cn("size-5", isRefreshing && "animate-spin")}
              aria-hidden="true"
            />
          </IconAction>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <CurrentWeather data={weatherData} place={place} />
        </Reveal>
        <Reveal index={1} className="min-w-0">
          <HourlyWeather hours={summary.getHourly()} />
        </Reveal>
        <Reveal index={2} className="min-w-0">
          <WeatherDetails data={weatherData} />
        </Reveal>
        <Reveal index={3} className="min-w-0">
          <FiveDayWeatherForecast days={summary.getDaily()} />
        </Reveal>
      </div>

      <ActivitySection
        forecast={forecastData}
        coordinates={weatherData.coord}
        placeName={place.name}
      />
    </div>
  );
}
