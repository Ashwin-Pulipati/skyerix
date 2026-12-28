"use client";

import { Star } from "lucide-react";
import { toast } from "sonner";
import { IconAction } from "@/components/icon-action";
import { useFavorites } from "@/hooks/use-favorites";
import { toCoordinatesId } from "@/lib/coordinates";
import { cn } from "@/lib/utils";
import { favoritesStore } from "@/stores/favorites-store";
import type { Coordinates, Place } from "@/types/weather";

interface FavoriteButtonProps {
  readonly coordinates: Coordinates;
  readonly place: Place;
}

export function FavoriteButton({ coordinates, place }: FavoriteButtonProps) {
  const id = toCoordinatesId(coordinates);
  const isFavorite = useFavorites().some((favorite) => favorite.id === id);

  const handleToggle = () => {
    if (isFavorite) {
      favoritesStore.remove(id);
      toast.success(`Removed ${place.name} from favorites`);
    } else {
      favoritesStore.add({ ...place, ...coordinates });
      toast.success(`Added ${place.name} to favorites`);
    }
  };

  return (
    <IconAction
      label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      variant={isFavorite ? "secondary" : "outline"}
      onClick={handleToggle}
    >
      <Star
        className={cn("size-5", isFavorite && "fill-current")}
        aria-hidden="true"
      />
    </IconAction>
  );
}
