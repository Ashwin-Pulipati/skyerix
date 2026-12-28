import Image from "next/image";
import { cn } from "@/lib/utils";
import type { WeatherCondition } from "@/types/weather";

interface WeatherIconProps {
  readonly condition: WeatherCondition;
  readonly size: number;
  readonly className?: string;
  readonly loading?: "eager" | "lazy";
}

export function WeatherIcon({
  condition,
  size,
  className,
  loading = "lazy",
}: WeatherIconProps) {
  return (
    <Image
      src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
      alt=""
      width={size}
      height={size}
      loading={loading}
      className={cn(
        "drop-shadow-[0_1px_2px_rgb(0_0_0/0.45)] dark:drop-shadow-none",
        className
      )}
    />
  );
}
