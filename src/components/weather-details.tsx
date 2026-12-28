import { Compass, Gauge, Sunrise, Sunset } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CityClock } from "@/lib/city-clock";
import { formatWindDirection } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { WeatherData } from "@/types/weather";

interface WeatherDetailsProps {
  readonly data: WeatherData;
}

export function WeatherDetails({ data }: WeatherDetailsProps) {
  const { main, sys, wind, timezone } = data;
  const clock = new CityClock(timezone);
  const formatSunTime = (timestamp: number) =>
    timestamp ? clock.formatTime(timestamp) : "—";

  const details = [
    {
      title: "Sunrise",
      value: formatSunTime(sys.sunrise),
      icon: Sunrise,
      color: "text-secondary",
    },
    {
      title: "Sunset",
      value: formatSunTime(sys.sunset),
      icon: Sunset,
      color: "text-primary",
    },
    {
      title: "Wind direction",
      value: formatWindDirection(wind.deg),
      icon: Compass,
      color: "text-green",
    },
    {
      title: "Pressure",
      value: `${main.pressure} hPa`,
      icon: Gauge,
      color: "text-accent",
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-display text-xl tracking-tight sm:text-2xl">
          <h2>Weather details</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <dl className="grid flex-1 gap-4 sm:grid-cols-2">
          {details.map(({ title, value, icon: Icon, color }) => (
            <div
              key={title}
              className="grid grid-cols-[auto_1fr] content-center items-center gap-x-3 rounded-lg border p-4"
            >
              <Icon
                className={cn("row-span-2 size-5", color)}
                aria-hidden="true"
              />
              <dt className="text-sm font-medium">{title}</dt>
              <dd className="font-mono text-sm text-muted-foreground">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">
          Times are shown in the city&apos;s local time.
        </p>
      </CardContent>
    </Card>
  );
}
