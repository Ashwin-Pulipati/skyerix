import {
  Bike,
  Footprints,
  Sandwich,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { BestWindows } from "@/components/planner/best-windows";
import { CityRanking } from "@/components/planner/city-ranking";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { RankedCity } from "@/hooks/use-city-ranking";
import { ACTIVITIES, type Activity, type ActivityId } from "@/lib/activities";
import { ActivityPlanner } from "@/lib/activity-planner";
import type { ForecastData } from "@/types/weather";

const MAX_WINDOWS = 3;

const ICONS: Record<ActivityId, LucideIcon> = {
  running: Footprints,
  cycling: Bike,
  picnic: Sandwich,
  laundry: Shirt,
};

interface ActivityPlannerCardProps {
  readonly forecast: ForecastData;
  readonly placeName: string;
  readonly activity: Activity;
  readonly ranking: RankedCity[];
  readonly onActivityChange: (id: string) => void;
}

export function ActivityPlannerCard({
  forecast,
  placeName,
  activity,
  ranking,
  onActivityChange,
}: ActivityPlannerCardProps) {
  const windows = new ActivityPlanner(forecast)
    .getBestWindowPerDay(activity)
    .slice(0, MAX_WINDOWS);
  const hasSuitableWindow = windows.some(({ rating }) => rating !== "poor");

  return (
    <Card>
      <Tabs
        value={activity.id}
        onValueChange={onActivityChange}
        className="gap-6"
      >
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="font-display text-xl tracking-tight sm:text-2xl">
              <h2>Best time to go</h2>
            </CardTitle>
            <TabsList
              aria-label="Activity"
              className="grid h-auto grid-cols-2 rounded-2xl sm:inline-flex sm:rounded-full"
            >
              {ACTIVITIES.map(({ id, label }) => {
                const Icon = ICONS[id];
                return (
                  <TabsTrigger key={id} value={id}>
                    <Icon aria-hidden="true" />
                    {label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
        </CardHeader>
        <CardContent>
          <TabsContent value={activity.id}>
            <Reveal key={activity.id} className="grid gap-6 lg:grid-cols-2">
              <section className="min-w-0 space-y-3">
                <h3 className="font-medium">
                  {hasSuitableWindow
                    ? `Best times to ${activity.action} in ${placeName}`
                    : `No good time to ${activity.action} in ${placeName} in the next 5 days`}
                </h3>
                <BestWindows windows={windows} />
              </section>
              <section className="min-w-0 space-y-3">
                <h3 className="font-medium">Your favorites, ranked</h3>
                <CityRanking ranking={ranking} />
              </section>
            </Reveal>
          </TabsContent>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">
            Based on the forecast in 3-hour steps, in each city&apos;s local
            time.
          </p>
        </CardFooter>
      </Tabs>
    </Card>
  );
}
