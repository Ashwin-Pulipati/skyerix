import type { Metadata } from "next";
import { WeatherDashboard } from "@/components/dashboard/weather-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function WeatherDashboardPage() {
  return <WeatherDashboard />;
}
