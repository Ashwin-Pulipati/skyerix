const createFormatter = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" });

const FORMATTERS = {
  time: createFormatter({ hour: "numeric", minute: "2-digit" }),
  hour: createFormatter({ hour: "numeric" }),
  weekday: createFormatter({ weekday: "short" }),
  date: createFormatter({ weekday: "short", month: "short", day: "numeric" }),
};

export class CityClock {
  constructor(private readonly offsetSeconds: number) {}

  private toLocalDate(timestamp: number): Date {
    return new Date((timestamp + this.offsetSeconds) * 1000);
  }

  formatTime(timestamp: number): string {
    return FORMATTERS.time.format(this.toLocalDate(timestamp));
  }

  formatHour(timestamp: number): string {
    const date = this.toLocalDate(timestamp);
    const formatter = date.getUTCMinutes() ? FORMATTERS.time : FORMATTERS.hour;
    return formatter.format(date);
  }

  formatWeekday(timestamp: number): string {
    return FORMATTERS.weekday.format(this.toLocalDate(timestamp));
  }

  formatDate(timestamp: number): string {
    return FORMATTERS.date.format(this.toLocalDate(timestamp));
  }

  getDayKey(timestamp: number): string {
    return this.toLocalDate(timestamp).toISOString().slice(0, 10);
  }

  getHour(timestamp: number): number {
    const date = this.toLocalDate(timestamp);
    return date.getUTCHours() + date.getUTCMinutes() / 60;
  }
}
