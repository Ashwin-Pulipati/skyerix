"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import L, { type LeafletKeyboardEvent } from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, TileLayer, Tooltip, useMap } from "react-leaflet";
import { useFavorites } from "@/hooks/use-favorites";
import type { RankedCity } from "@/hooks/use-city-ranking";
import type { Activity } from "@/lib/activities";
import type { Rating } from "@/lib/activity-planner";
import { toCoordinatesId } from "@/lib/coordinates";
import { formatPlace } from "@/lib/format";
import { buildCityHref } from "@/lib/routes";
import type { FavoriteCity } from "@/stores/favorites-store";
import type { Coordinates } from "@/types/weather";

const createPin = (color: string) =>
  L.divIcon({
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" style="color:${color};display:block">
        <path d="M12 22s-9-6-9-12a9 9 0 1 1 18 0c0 6-9 12-9 12z" fill="currentColor" stroke="black"/>
        <circle cx="12" cy="10" r="3.2" fill="var(--background)"/>
      </svg>
    `,
    className: "",
    iconSize: [28, 28],
    iconAnchor: [14, 26],
  });

const RATING_PINS: Record<Rating, L.DivIcon> = {
  great: createPin("var(--green)"),
  good: createPin("var(--primary)"),
  fair: createPin("var(--secondary)"),
  poor: createPin("var(--destructive)"),
};
const UNRATED_PIN = createPin("var(--muted-foreground)");
const SELECTED_PIN = createPin("var(--accent)");

function FitToPoints({ points }: { readonly points: Coordinates[] }) {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(L.latLngBounds(points.map(({ lat, lon }) => [lat, lon])), {
      padding: [32, 32],
      maxZoom: 8,
    });
  }, [map, points]);

  return null;
}

export interface WorldMapCanvasProps {
  readonly coordinates: Coordinates;
  readonly name: string;
  readonly activity: Activity;
  readonly ranking: RankedCity[];
}

export default function WorldMapCanvas({
  coordinates,
  name,
  activity,
  ranking,
}: WorldMapCanvasProps) {
  const router = useRouter();
  const favorites = useFavorites();
  const { lat, lon } = coordinates;

  const points = useMemo(
    () => [{ lat, lon }, ...favorites],
    [favorites, lat, lon]
  );
  const isFavorite = favorites.some(
    (favorite) => favorite.id === toCoordinatesId(coordinates)
  );

  const openCity = (city: FavoriteCity) => router.push(buildCityHref(city));

  return (
    <MapContainer
      center={[lat, lon]}
      zoom={4}
      className="z-0 size-full rounded-lg border"
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <FitToPoints points={points} />
      {ranking.map(({ city, best }) => {
        const title = `${formatPlace(city)}: ${best?.rating ?? "not rated"} for ${activity.label.toLowerCase()}`;
        return (
          <Marker
            key={`${city.id}-${title}`}
            position={[city.lat, city.lon]}
            icon={best ? RATING_PINS[best.rating] : UNRATED_PIN}
            title={title}
            eventHandlers={{
              click: () => openCity(city),
              keydown: ({ originalEvent }: LeafletKeyboardEvent) => {
                if (originalEvent.key === "Enter") openCity(city);
              },
            }}
          >
            <Tooltip direction="top" offset={[0, -24]}>
              {title}
            </Tooltip>
          </Marker>
        );
      })}
      {!isFavorite && (
        <Marker position={[lat, lon]} icon={SELECTED_PIN} title={name}>
          <Tooltip direction="top" offset={[0, -24]}>
            {name}
          </Tooltip>
        </Marker>
      )}
    </MapContainer>
  );
}
