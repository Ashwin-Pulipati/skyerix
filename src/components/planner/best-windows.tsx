import { RatingBadge } from "@/components/planner/rating";
import type { ActivityWindow } from "@/lib/activity-planner";
import { describeWind, formatTemperature } from "@/lib/format";
import { cn } from "@/lib/utils";

interface BestWindowsProps {
  readonly windows: ActivityWindow[];
}

export function BestWindows({ windows }: BestWindowsProps) {
  return (
    <ol className="space-y-3">
      {windows.map((window, index) => (
        <li
          key={window.timestamp}
          className={cn(
            "rounded-lg border p-4",
            index === 0 && "border-primary/40 bg-card-gradient"
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-medium">
              {window.date}
              <span className="block text-sm text-muted-foreground">
                {window.time}
              </span>
            </p>
            <RatingBadge rating={window.rating} />
          </div>
          <p className="mt-2 text-sm">
            Feels like {formatTemperature(window.temperature)},{" "}
            {describeWind(window.wind)}, {Math.round(window.rainChance * 100)}%
            chance of rain or snow.
          </p>
          {window.issue && (
            <p className="text-sm text-muted-foreground">
              Main drawback: {window.issue.toLowerCase()}.
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
