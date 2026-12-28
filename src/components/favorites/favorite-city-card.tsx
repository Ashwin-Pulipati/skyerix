"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { WeatherIcon } from "@/components/weather-icon";
import { useWeatherQuery } from "@/hooks/use-weather";
import { formatTemperature } from "@/lib/format";
import { buildCityHref } from "@/lib/routes";
import { favoritesStore, type FavoriteCity } from "@/stores/favorites-store";

interface FavoriteCityCardProps {
  readonly city: FavoriteCity;
}

export function FavoriteCityCard({ city }: FavoriteCityCardProps) {
  const { data: weather, isPending } = useWeatherQuery({
    lat: city.lat,
    lon: city.lon,
  });
  const condition = weather?.weather[0];

  const handleRemove = () => {
    favoritesStore.remove(city.id);
    toast.success(`Removed ${city.name} from favorites`);
  };

  return (
    <Card className="relative w-72 flex-row items-center gap-3 bg-card-gradient py-4 pr-12 pl-4 transition-shadow focus-within:ring-2 focus-within:ring-ring hover:shadow-md hover:ring-2 hover:ring-primary">
      {condition && (
        <WeatherIcon condition={condition} size={40} className="size-10" />
      )}
      <div className="min-w-0 flex-1">
        <Link
          href={buildCityHref(city)}
          className="block truncate font-medium outline-none after:absolute after:inset-0"
        >
          {city.name}
        </Link>
        <p className="truncate text-xs text-muted-foreground">{city.country}</p>
      </div>
      {isPending ? (
        <Skeleton className="h-8 w-12" />
      ) : (
        <div className="max-w-24 text-right">
          <p className="font-display text-2xl font-bold tracking-tight">
            {weather ? formatTemperature(weather.main.temp) : "—"}
          </p>
          <p className="truncate text-xs text-muted-foreground capitalize">
            {condition?.description ?? "Unavailable"}
          </p>
        </div>
      )}
      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute top-2 right-2 rounded-full bg-muted hover:bg-destructive hover:text-destructive-foreground dark:hover:bg-destructive"
        onClick={handleRemove}
        aria-label={`Remove ${city.name} from favorites`}
      >
        <X aria-hidden="true" />
      </Button>
    </Card>
  );
}
