"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  Clock,
  Loader2,
  Search,
  Star,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import useDebounce from "react-use/lib/useDebounce";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useFavorites } from "@/hooks/use-favorites";
import { useSearchHistory } from "@/hooks/use-search-history";
import { useLocationSearch } from "@/hooks/use-weather";
import { toCoordinatesId } from "@/lib/coordinates";
import { formatPlace } from "@/lib/format";
import { buildCityHref } from "@/lib/routes";
import { MAX_QUERY_LENGTH, MIN_QUERY_LENGTH } from "@/lib/search";
import { favoritesStore } from "@/stores/favorites-store";
import { searchHistoryStore } from "@/stores/search-history-store";
import type { Coordinates, Place } from "@/types/weather";

type SearchablePlace = Coordinates & Place;

const DEBOUNCE_MS = 300;

const searchedAtFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

interface PlaceItemProps {
  readonly value: string;
  readonly place: SearchablePlace;
  readonly icon: LucideIcon;
  readonly onSelect: (place: SearchablePlace) => void;
  readonly children?: ReactNode;
}

function PlaceItem({
  value,
  place,
  icon: Icon,
  onSelect,
  children,
}: PlaceItemProps) {
  return (
    <CommandItem
      value={value}
      onSelect={() => onSelect(place)}
      className="px-3 py-2.5"
    >
      <Icon className="text-current" aria-hidden="true" />
      <span className="flex-1 truncate">{formatPlace(place)}</span>
      {children}
    </CommandItem>
  );
}

function SavedGroupHeader({
  title,
  onClear,
}: {
  readonly title: string;
  readonly onClear: () => void;
}) {
  return (
    <div className="flex items-center justify-between px-2 py-1">
      <p className="text-xs font-medium text-muted-foreground">{title}</p>
      <Button
        variant="ghost"
        size="sm"
        onClick={onClear}
        aria-label={`Clear ${title.toLowerCase()}`}
        className="rounded-full text-destructive hover:bg-destructive hover:text-destructive-foreground dark:hover:bg-destructive"
      >
        <XCircle aria-hidden="true" />
        Clear
      </Button>
    </div>
  );
}

interface CitySearchDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

export default function CitySearchDialog({
  open,
  onOpenChange,
}: CitySearchDialogProps) {
  const [query, setQuery] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const router = useRouter();
  const favorites = useFavorites();
  const history = useSearchHistory();

  const term = query.trim();
  useDebounce(() => setDebouncedTerm(term), DEBOUNCE_MS, [term]);

  const search = useLocationSearch(debouncedTerm);
  const isSearchable = term.length >= MIN_QUERY_LENGTH;
  const isSearching =
    isSearchable && (term !== debouncedTerm || search.isFetching);
  const suggestions = isSearchable && !isSearching ? (search.data ?? []) : [];

  const matchesTerm = (place: SearchablePlace) =>
    formatPlace(place).toLowerCase().includes(term.toLowerCase());
  const visibleFavorites = favorites.filter(matchesTerm);
  const visibleHistory = history.filter(matchesTerm);

  const getStatus = (): string => {
    if (!isSearchable) {
      return `Type at least ${MIN_QUERY_LENGTH} characters to search.`;
    }
    if (isSearching) return "Searching…";
    if (search.error) return search.error.message;
    if (suggestions.length === 0) return "No cities found.";
    return `${suggestions.length} ${suggestions.length === 1 ? "city" : "cities"} found.`;
  };

  const handleSelect = ({ name, state, country, lat, lon }: SearchablePlace) => {
    searchHistoryStore.add({ name, state, country, lat, lon });
    onOpenChange(false);
    router.push(buildCityHref({ lat, lon, name }));
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search cities"
      description="Search for a city, or pick a favorite or recent search."
      shouldFilter={false}
    >
      <CommandInput
        placeholder="Search cities..."
        value={query}
        onValueChange={setQuery}
        maxLength={MAX_QUERY_LENGTH}
      />
      <p
        role="status"
        className="flex items-center gap-2 px-5 text-xs text-muted-foreground"
      >
        {isSearching && (
          <Loader2 className="size-3 animate-spin" aria-hidden="true" />
        )}
        {getStatus()}
      </p>
      <CommandList className="p-2">
        {suggestions.length > 0 && (
          <CommandGroup heading="Suggestions">
            {suggestions.map((place) => {
              const id = `suggestion-${toCoordinatesId(place)}`;
              return (
                <PlaceItem
                  key={id}
                  value={id}
                  place={place}
                  icon={Search}
                  onSelect={handleSelect}
                />
              );
            })}
          </CommandGroup>
        )}

        {visibleFavorites.length > 0 && (
          <CommandGroup
            heading={
              <SavedGroupHeader
                title="Favorites"
                onClear={favoritesStore.clear}
              />
            }
          >
            {visibleFavorites.map((city) => (
              <PlaceItem
                key={city.id}
                value={`favorite-${city.id}`}
                place={city}
                icon={Star}
                onSelect={handleSelect}
              />
            ))}
          </CommandGroup>
        )}

        {visibleHistory.length > 0 && (
          <CommandGroup
            heading={
              <SavedGroupHeader
                title="Recent searches"
                onClear={searchHistoryStore.clear}
              />
            }
          >
            {visibleHistory.map((item) => (
              <PlaceItem
                key={item.id}
                value={`history-${item.id}`}
                place={item}
                icon={Clock}
                onSelect={handleSelect}
              >
                <span className="text-xs whitespace-nowrap">
                  {searchedAtFormatter.format(item.searchedAt)}
                </span>
              </PlaceItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}
