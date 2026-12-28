"use client";

import { useState } from "react";
import { WorldMap } from "@/components/favorites/world-map";
import { Reveal } from "@/components/motion/reveal";
import { ActivityPlannerCard } from "@/components/planner/activity-planner-card";
import { useCityRanking } from "@/hooks/use-city-ranking";
import { useFavorites } from "@/hooks/use-favorites";
import { ACTIVITIES, type Activity } from "@/lib/activities";
import type { Coordinates, ForecastData } from "@/types/weather";

interface ActivitySectionProps {
  readonly forecast: ForecastData;
  readonly coordinates: Coordinates;
  readonly placeName: string;
}

export function ActivitySection({
  forecast,
  coordinates,
  placeName,
}: ActivitySectionProps) {
  const [activity, setActivity] = useState<Activity>(ACTIVITIES[0]);
  const ranking = useCityRanking(useFavorites(), activity);

  const handleActivityChange = (id: string) => {
    setActivity(ACTIVITIES.find((item) => item.id === id) ?? ACTIVITIES[0]);
  };

  return (
    <>
      <Reveal index={4}>
        <ActivityPlannerCard
          forecast={forecast}
          placeName={placeName}
          activity={activity}
          ranking={ranking}
          onActivityChange={handleActivityChange}
        />
      </Reveal>
      <Reveal index={5}>
        <WorldMap
          coordinates={coordinates}
          name={placeName}
          activity={activity}
          ranking={ranking}
        />
      </Reveal>
    </>
  );
}
