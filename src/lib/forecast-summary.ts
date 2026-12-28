import { CityClock } from "@/lib/city-clock";
import type {
  ForecastData,
  ForecastEntry,
  WeatherCondition,
} from "@/types/weather";

const SECONDS_PER_DAY = 86_400;
const HOURLY_ENTRIES = 8;
const FORECAST_DAYS = 5;
const MIDDAY_HOUR = 12;

export interface HourlyForecast {
  timestamp: number;
  time: string;
  day: string;
  temp: number;
  feelsLike: number;
}

export interface DailyForecast {
  key: string;
  label: string;
  tempMin: number;
  tempMax: number;
  humidity: number;
  wind: number;
  condition: WeatherCondition;
}

export class ForecastSummary {
  private readonly clock: CityClock;
  private readonly today: string;
  private readonly tomorrow: string;

  constructor(
    private readonly forecast: ForecastData,
    observedAt: number
  ) {
    this.clock = new CityClock(forecast.city.timezone);
    this.today = this.clock.getDayKey(observedAt);
    this.tomorrow = this.clock.getDayKey(observedAt + SECONDS_PER_DAY);
  }

  getHourly(): HourlyForecast[] {
    return this.forecast.list.slice(0, HOURLY_ENTRIES).map((entry) => ({
      timestamp: entry.dt,
      time: this.clock.formatHour(entry.dt),
      day: this.getDayLabel(entry.dt),
      temp: Math.round(entry.main.temp),
      feelsLike: Math.round(entry.main.feels_like),
    }));
  }

  getDaily(): DailyForecast[] {
    const days = new Map<string, ForecastEntry[]>();

    for (const entry of this.forecast.list) {
      const key = this.clock.getDayKey(entry.dt);
      if (key <= this.today) continue;
      const entries = days.get(key);
      if (entries) entries.push(entry);
      else days.set(key, [entry]);
    }

    return Array.from(days, ([key, entries]) =>
      this.summarizeDay(key, entries)
    ).slice(0, FORECAST_DAYS);
  }

  private getDayLabel(timestamp: number): string {
    const key = this.clock.getDayKey(timestamp);
    if (key === this.today) return "Today";
    if (key === this.tomorrow) return "Tomorrow";
    return this.clock.formatWeekday(timestamp);
  }

  private summarizeDay(key: string, entries: ForecastEntry[]): DailyForecast {
    const middayEntry = entries.reduce((closest, entry) =>
      this.getMiddayDistance(entry) < this.getMiddayDistance(closest)
        ? entry
        : closest
    );
    const totalHumidity = entries.reduce(
      (total, entry) => total + entry.main.humidity,
      0
    );

    return {
      key,
      label: this.clock.formatDate(middayEntry.dt),
      tempMin: Math.min(...entries.map((entry) => entry.main.temp_min)),
      tempMax: Math.max(...entries.map((entry) => entry.main.temp_max)),
      humidity: Math.round(totalHumidity / entries.length),
      wind: Math.max(...entries.map((entry) => entry.wind.speed)),
      condition: middayEntry.weather[0],
    };
  }

  private getMiddayDistance(entry: ForecastEntry): number {
    return Math.abs(this.clock.getHour(entry.dt) - MIDDAY_HOUR);
  }
}
