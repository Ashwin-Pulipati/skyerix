import type { Activity } from "@/lib/activities";
import { CityClock } from "@/lib/city-clock";
import type { ForecastData, ForecastEntry } from "@/types/weather";

const THUNDERSTORM_MAX_ID = 299;
const HOURS_PER_WINDOW = 3;
const SECONDS_PER_WINDOW = HOURS_PER_WINDOW * 3600;
const ISSUE_THRESHOLD = 0.8;

export type Rating = "great" | "good" | "fair" | "poor";

export interface ActivityWindow {
  timestamp: number;
  date: string;
  time: string;
  score: number;
  rating: Rating;
  temperature: number;
  wind: number;
  rainChance: number;
  issue: string | null;
}

interface Factor {
  score: number;
  issue: string;
}

const clamp = (value: number): number => Math.min(1, Math.max(0, value));

const scoreBelow = (
  value: number,
  { comfortable, limit }: { comfortable: number; limit: number }
): number => clamp((limit - value) / (limit - comfortable));

function toRating(score: number): Rating {
  if (score >= 80) return "great";
  if (score >= 60) return "good";
  if (score >= 40) return "fair";
  return "poor";
}

export class ActivityPlanner {
  private readonly clock: CityClock;

  constructor(private readonly forecast: ForecastData) {
    this.clock = new CityClock(forecast.city.timezone);
  }

  getBestWindowPerDay(activity: Activity): ActivityWindow[] {
    const bestByDay = new Map<string, ActivityWindow>();

    for (const window of this.getWindows(activity)) {
      const best = bestByDay.get(window.date);
      if (!best || window.score > best.score) {
        bestByDay.set(window.date, window);
      }
    }

    return [...bestByDay.values()].sort(
      (a, b) => b.score - a.score || a.timestamp - b.timestamp
    );
  }

  private getWindows(activity: Activity): ActivityWindow[] {
    return this.forecast.list.flatMap((start, index, entries) => {
      const end = entries[index + 1];
      const hour = this.clock.getHour(start.dt);
      const isUsable =
        end?.dt === start.dt + SECONDS_PER_WINDOW &&
        hour >= activity.hours.from &&
        hour + HOURS_PER_WINDOW <= activity.hours.to;
      return isUsable ? [this.createWindow(activity, start, end)] : [];
    });
  }

  private createWindow(
    activity: Activity,
    start: ForecastEntry,
    end: ForecastEntry
  ): ActivityWindow {
    const temperature = (start.main.feels_like + end.main.feels_like) / 2;
    const wind = Math.max(start.wind.speed, end.wind.speed);
    const rainChance = Math.max(start.pop, end.pop);
    const factors = this.getFactors(activity, start, end, {
      temperature,
      wind,
      rainChance,
    });
    const weakest = factors.reduce((lowest, factor) =>
      factor.score < lowest.score ? factor : lowest
    );
    const score = Math.round(
      factors.reduce((total, factor) => total * factor.score, 100)
    );

    return {
      timestamp: start.dt,
      date: this.clock.formatDate(start.dt),
      time: `${this.clock.formatHour(start.dt)} – ${this.clock.formatHour(end.dt)}`,
      score,
      rating: toRating(score),
      temperature,
      wind,
      rainChance,
      issue: weakest.score < ISSUE_THRESHOLD ? weakest.issue : null,
    };
  }

  private getFactors(
    activity: Activity,
    start: ForecastEntry,
    end: ForecastEntry,
    {
      temperature,
      wind,
      rainChance,
    }: Pick<ActivityWindow, "temperature" | "wind" | "rainChance">
  ): Factor[] {
    const { min, max, tolerance } = activity.temperature;
    const hasStorm = [start, end].some(({ weather }) =>
      weather.some(({ id }) => id <= THUNDERSTORM_MAX_ID)
    );
    const isDark = [start, end].some(({ sys }) => sys.pod === "n");
    const factors: Factor[] = [
      { score: hasStorm ? 0 : 1, issue: "Thunderstorms" },
      {
        score: activity.needsDaylight && isDark ? 0 : 1,
        issue: "Not enough daylight",
      },
      { score: 1 - rainChance, issue: "Rain or snow likely" },
      {
        score: clamp(1 - Math.max(min - temperature, temperature - max) / tolerance),
        issue: temperature < min ? "Too cold" : "Too hot",
      },
      { score: scoreBelow(wind, activity.wind), issue: "Too windy" },
    ];

    if (activity.humidity) {
      const humidity = (start.main.humidity + end.main.humidity) / 2;
      factors.push({
        score: scoreBelow(humidity, activity.humidity),
        issue: "Too humid",
      });
    }

    return factors;
  }
}
