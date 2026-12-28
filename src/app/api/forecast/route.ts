import { createCoordinatesHandler } from "@/server/api-handler";
import {
  openWeatherClient,
  WEATHER_TTL_SECONDS,
} from "@/server/openweather-client";

export const GET = createCoordinatesHandler(
  (coordinates) => openWeatherClient.getForecast(coordinates),
  WEATHER_TTL_SECONDS
);
