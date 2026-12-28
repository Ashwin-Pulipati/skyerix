import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { HourlyForecast } from "@/lib/forecast-summary";
import { formatTemperature } from "@/lib/format";

const HourlyChart = dynamic(() => import("@/components/hourly-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-72" />,
});

interface HourlyWeatherProps {
  readonly hours: HourlyForecast[];
}

export function HourlyWeather({ hours }: HourlyWeatherProps) {
  return (
    <Card className="h-full">
      <Tabs defaultValue="table" className="gap-6">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="font-display text-xl tracking-tight sm:text-2xl">
              <h2>Next 24 hours</h2>
            </CardTitle>
            <TabsList aria-label="Hourly weather view">
              <TabsTrigger value="table">Table</TabsTrigger>
              <TabsTrigger value="chart">Chart</TabsTrigger>
            </TabsList>
          </div>
        </CardHeader>
        <CardContent>
          <TabsContent value="table">
            <Table label="Hourly weather table">
              <TableCaption>
                Temperature every 3 hours, in the city&apos;s local time.
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Day</TableHead>
                  <TableHead>Temp</TableHead>
                  <TableHead>Feels like</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hours.map((hour) => (
                  <TableRow key={hour.timestamp}>
                    <TableCell className="font-medium">{hour.time}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {hour.day}
                    </TableCell>
                    <TableCell className="font-mono">
                      {formatTemperature(hour.temp)}
                    </TableCell>
                    <TableCell className="font-mono">
                      {formatTemperature(hour.feelsLike)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="chart">
            <HourlyChart hours={hours} />
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
