import Link from "next/link";
import { RatingBadge } from "@/components/planner/rating";
import { Skeleton } from "@/components/ui/skeleton";
import type { RankedCity } from "@/hooks/use-city-ranking";
import { formatPlace } from "@/lib/format";
import { buildCityHref } from "@/lib/routes";

const MIN_CITIES = 2;

interface CityRankingProps {
  readonly ranking: RankedCity[];
}

function CityOutlook({ best, isPending }: Omit<RankedCity, "city">) {
  if (isPending) return <Skeleton className="h-5 w-16" />;
  if (!best) {
    return (
      <span className="text-sm text-muted-foreground">Unavailable</span>
    );
  }
  return <RatingBadge rating={best.rating} />;
}

export function CityRanking({ ranking }: CityRankingProps) {
  if (ranking.length < MIN_CITIES) {
    return (
      <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        Save at least {MIN_CITIES} cities as favorites to compare them here.
      </p>
    );
  }

  return (
    <ol className="divide-y rounded-lg border">
      {ranking.map(({ city, best, isPending }, index) => (
        <li key={city.id} className="flex items-center gap-3 px-4 py-3">
          <span className="font-mono text-sm text-muted-foreground">
            {index + 1}
          </span>
          <div className="min-w-0 flex-1">
            <Link
              href={buildCityHref(city)}
              className="block truncate rounded-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {formatPlace(city)}
            </Link>
            {best && (
              <p className="text-xs text-muted-foreground">
                {best.date},{" "}
                <span className="whitespace-nowrap">{best.time}</span>
              </p>
            )}
          </div>
          <CityOutlook best={best} isPending={isPending} />
        </li>
      ))}
    </ol>
  );
}
