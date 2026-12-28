import { NextResponse, type NextRequest } from "next/server";
import { MAX_QUERY_LENGTH, MIN_QUERY_LENGTH } from "@/lib/search";
import { respondWith } from "@/server/api-handler";
import {
  GEOCODING_TTL_SECONDS,
  openWeatherClient,
} from "@/server/openweather-client";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (query.length < MIN_QUERY_LENGTH || query.length > MAX_QUERY_LENGTH) {
    return NextResponse.json(
      {
        message: `Search must be ${MIN_QUERY_LENGTH} to ${MAX_QUERY_LENGTH} characters long.`,
      },
      { status: 400 }
    );
  }

  return respondWith(
    () => openWeatherClient.searchLocations(query),
    GEOCODING_TTL_SECONDS
  );
}
