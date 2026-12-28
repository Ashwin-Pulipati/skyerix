"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { HourlyForecast } from "@/lib/forecast-summary";
import { formatTemperature } from "@/lib/format";

interface HourlyChartProps {
  readonly hours: HourlyForecast[];
}

export default function HourlyChart({ hours }: HourlyChartProps) {
  return (
    <div
      className="h-72 text-sm"
      role="group"
      aria-label="Line chart of temperature and feels-like temperature for the next 24 hours. The Table tab has the same data."
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={hours}
          margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
        >
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="time"
            stroke="var(--muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="var(--muted-foreground)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            width={36}
            tickFormatter={formatTemperature}
          />
          <Tooltip
            formatter={(value) => `${value}°`}
            contentStyle={{
              background: "var(--popover)",
              borderColor: "var(--border)",
              borderRadius: "var(--radius)",
              color: "var(--popover-foreground)",
            }}
          />
          <Legend verticalAlign="top" iconType="plainline" height={32} />
          <Line
            type="monotone"
            dataKey="temp"
            name="Temperature"
            stroke="var(--primary)"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="feelsLike"
            name="Feels like"
            stroke="var(--secondary)"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
