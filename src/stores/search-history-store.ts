import { toCoordinatesId } from "@/lib/coordinates";
import { PersistentCollection } from "@/stores/persistent-collection";
import { isSavedPlace, type SavedPlace } from "@/stores/saved-place";

const MAX_ENTRIES = 10;

interface SearchHistoryItem extends SavedPlace {
  searchedAt: number;
}

const isSearchHistoryItem = (value: unknown): value is SearchHistoryItem =>
  isSavedPlace(value) &&
  "searchedAt" in value &&
  Number.isFinite(value.searchedAt);

class SearchHistoryStore extends PersistentCollection<SearchHistoryItem> {
  constructor() {
    super("search-history", isSearchHistoryItem);
  }

  add = (place: Omit<SearchHistoryItem, "id" | "searchedAt">): void => {
    const id = toCoordinatesId(place);
    this.update((history) =>
      [
        { ...place, id, searchedAt: Date.now() },
        ...history.filter((item) => toCoordinatesId(item) !== id),
      ].slice(0, MAX_ENTRIES)
    );
  };
}

export const searchHistoryStore = new SearchHistoryStore();
