"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView } from "motion/react";
import type { WorldMapCanvasProps } from "@/components/favorites/world-map-canvas";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const WorldMapCanvas = dynamic(
  () => import("@/components/favorites/world-map-canvas"),
  { ssr: false, loading: () => <Skeleton className="size-full" /> }
);

const LEGEND = [
  { label: "Great", className: "bg-green" },
  { label: "Good", className: "bg-primary" },
  { label: "Fair", className: "bg-secondary" },
  { label: "Poor", className: "bg-destructive" },
  { label: "Not rated", className: "bg-muted-foreground" },
  { label: "Selected location", className: "bg-accent" },
];

export function WorldMap(props: WorldMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isNearby = useInView(containerRef, { once: true, margin: "400px 0px" });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-xl tracking-tight sm:text-2xl">
          <h2>World map</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          ref={containerRef}
          role="region"
          aria-label="World map of favorite cities and the selected location"
          className="h-[360px] md:h-[500px]"
        >
          {isNearby ? (
            <WorldMapCanvas {...props} />
          ) : (
            <Skeleton className="size-full" />
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2">
        <p className="text-sm text-muted-foreground">
          Favorites are colored by their best {props.activity.label.toLowerCase()}{" "}
          conditions in the next 5 days.
        </p>
        <ul
          aria-label="Map legend"
          className="flex flex-wrap gap-4 rounded-md border px-3 py-2 text-xs font-medium"
        >
          {LEGEND.map(({ label, className }) => (
            <li key={label} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-2.5 w-5 rounded-sm ${className}`}
              />
              {label}
            </li>
          ))}
        </ul>
      </CardFooter>
    </Card>
  );
}
