import { createCoordinatesHandler } from "@/server/api-handler";
import {
  openWeatherClient,
  GEOCODING_TTL_SECONDS,
} from "@/server/openweather-client";

export const GET = createCoordinatesHandler(
  (coordinates) => openWeatherClient.reverseGeocode(coordinates),
  GEOCODING_TTL_SECONDS
);
