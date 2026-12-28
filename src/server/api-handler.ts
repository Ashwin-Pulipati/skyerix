import "server-only";

import { NextResponse, type NextRequest } from "next/server";
import { parseCoordinates } from "@/lib/coordinates";
import { OpenWeatherError } from "@/server/openweather-client";
import type { Coordinates } from "@/types/weather";

export async function respondWith<T>(
  load: () => Promise<T>,
  ttlSeconds: number
): Promise<NextResponse> {
  try {
    return NextResponse.json(await load(), {
      headers: {
        "Cache-Control": `public, max-age=0, s-maxage=${ttlSeconds}, stale-while-revalidate=${ttlSeconds}`,
      },
    });
  } catch (error) {
    if (error instanceof OpenWeatherError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status }
      );
    }
    return NextResponse.json(
      { message: "The weather service did not respond. Please try again." },
      { status: 504 }
    );
  }
}

export function createCoordinatesHandler<T>(
  load: (coordinates: Coordinates) => Promise<T>,
  ttlSeconds: number
) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const coordinates = parseCoordinates(request.nextUrl.searchParams);
    if (!coordinates) {
      return NextResponse.json(
        { message: "Valid lat and lon parameters are required." },
        { status: 400 }
      );
    }
    return respondWith(() => load(coordinates), ttlSeconds);
  };
}
