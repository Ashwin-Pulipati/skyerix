import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { WeatherIcon } from "@/components/weather-icon";
import { formatTemperature } from "@/lib/format";
import type { Place, WeatherData } from "@/types/weather";

interface CurrentWeatherProps {
  readonly data: WeatherData;
  readonly place: Place;
}

export function CurrentWeather({ data, place }: CurrentWeatherProps) {
  const {
    weather: [condition],
    main: { temp, feels_like, temp_min, temp_max, humidity },
    wind: { speed },
  } = data;
  const metrics = [
    { label: "Humidity", value: `${humidity}%`, icon: Droplets },
    { label: "Wind speed", value: `${speed} m/s`, icon: Wind },
  ];

  return (
    <Card className="h-full overflow-hidden bg-card-gradient">
      <CardContent className="grid h-full gap-6 sm:grid-cols-[1fr_auto]">
        <div className="min-w-0 space-y-8">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight break-words">
              {place.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {[place.state, place.country].filter(Boolean).join(", ")}
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <p className="font-display text-6xl leading-none font-bold tracking-tighter sm:text-7xl">
              {formatTemperature(temp)}
            </p>
            <div className="space-y-1 text-sm font-medium">
              <p className="text-muted-foreground">
                Feels like {formatTemperature(feels_like)}
              </p>
              <div className="flex gap-3">
                <span className="flex items-center gap-1 text-primary">
                  <ArrowDown className="size-3" aria-hidden="true" />
                  <span className="sr-only">Low</span>
                  {formatTemperature(temp_min)}
                </span>
                <span className="flex items-center gap-1 text-destructive">
                  <ArrowUp className="size-3" aria-hidden="true" />
                  <span className="sr-only">High</span>
                  {formatTemperature(temp_max)}
                </span>
              </div>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-4 text-sm">
            {metrics.map(({ label, value, icon: Icon }) => (
              <div key={label}>
                <dt className="flex items-center gap-2 font-medium">
                  <Icon
                    className="size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  {label}
                </dt>
                <dd className="pl-6 text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col items-center justify-center">
          <WeatherIcon
            condition={condition}
            size={160}
            className="size-40"
            loading="eager"
          />
          <p className="text-center font-mono text-sm font-medium capitalize">
            {condition.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
