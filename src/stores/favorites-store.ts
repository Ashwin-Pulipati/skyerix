import { toCoordinatesId } from "@/lib/coordinates";
import { PersistentCollection } from "@/stores/persistent-collection";
import { isSavedPlace, type SavedPlace } from "@/stores/saved-place";

export interface FavoriteCity extends SavedPlace {
  addedAt: number;
}

const isFavoriteCity = (value: unknown): value is FavoriteCity =>
  isSavedPlace(value) && "addedAt" in value && Number.isFinite(value.addedAt);

class FavoritesStore extends PersistentCollection<FavoriteCity> {
  constructor() {
    super("favorites", isFavoriteCity);
  }

  add = (city: Omit<FavoriteCity, "id" | "addedAt">): void => {
    const id = toCoordinatesId(city);
    this.update((favorites) =>
      favorites.some((favorite) => favorite.id === id)
        ? favorites
        : [...favorites, { ...city, id, addedAt: Date.now() }]
    );
  };

  remove = (id: string): void => {
    this.update((favorites) =>
      favorites.filter((favorite) => favorite.id !== id)
    );
  };
}

export const favoritesStore = new FavoritesStore();
