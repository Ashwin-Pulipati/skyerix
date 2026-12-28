"use client";

import { useForecastQueries } from "@/hooks/use-weather";
import type { Activity } from "@/lib/activities";
import { ActivityPlanner, type ActivityWindow } from "@/lib/activity-planner";
import type { FavoriteCity } from "@/stores/favorites-store";

export interface RankedCity {
  city: FavoriteCity;
  best: ActivityWindow | null;
  isPending: boolean;
}

export function useCityRanking(
  cities: readonly FavoriteCity[],
  activity: Activity
): RankedCity[] {
  const forecasts = useForecastQueries(cities);

  return cities
    .map((city, index) => {
      const { data, isPending } = forecasts[index];
      const best = data
        ? new ActivityPlanner(data).getBestWindowPerDay(activity)[0]
        : undefined;
      return { city, best: best ?? null, isPending };
    })
    .sort((a, b) => (b.best?.score ?? -1) - (a.best?.score ?? -1));
}
