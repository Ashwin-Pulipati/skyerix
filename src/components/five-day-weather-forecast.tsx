import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { DailyForecast } from "@/lib/forecast-summary";
import { formatTemperature } from "@/lib/format";

interface FiveDayWeatherForecastProps {
  readonly days: DailyForecast[];
}

export function FiveDayWeatherForecast({ days }: FiveDayWeatherForecastProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-display text-xl tracking-tight sm:text-2xl">
          <h2>5-day forecast</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table label="5-day forecast table">
          <TableCaption>
            Daily highs, lows, average humidity, and peak wind speed.
          </TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead className="text-center">Low / High</TableHead>
              <TableHead className="text-right">Humidity / Wind</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {days.map((day) => (
              <TableRow key={day.key}>
                <TableCell>
                  <p className="font-medium">{day.label}</p>
                  <p className="text-muted-foreground capitalize">
                    {day.condition.description}
                  </p>
                </TableCell>
                <TableCell className="font-mono">
                  <div className="flex items-center justify-center gap-3">
                    <span className="flex items-center gap-1 text-primary">
                      <ArrowDown className="size-4" aria-hidden="true" />
                      {formatTemperature(day.tempMin)}
                    </span>
                    <span className="flex items-center gap-1 text-destructive">
                      <ArrowUp className="size-4" aria-hidden="true" />
                      {formatTemperature(day.tempMax)}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="font-mono">
                  <div className="flex flex-col items-end gap-1 sm:flex-row sm:justify-end sm:gap-4">
                    <span className="flex items-center gap-1">
                      <Droplets
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                      {day.humidity}%
                    </span>
                    <span className="flex items-center gap-1">
                      <Wind
                        className="size-4 text-primary"
                        aria-hidden="true"
                      />
                      {day.wind.toFixed(1)} m/s
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
