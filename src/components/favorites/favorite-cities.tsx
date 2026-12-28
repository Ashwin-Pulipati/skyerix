"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { FavoriteCityCard } from "@/components/favorites/favorite-city-card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useFavorites } from "@/hooks/use-favorites";

export function FavoriteCities() {
  const favorites = useFavorites();

  if (favorites.length === 0) return null;

  return (
    <section aria-labelledby="favorites-heading" className="space-y-3">
      <h2
        id="favorites-heading"
        className="font-display text-xl font-bold tracking-tight md:text-2xl"
      >
        Favorites
      </h2>
      <ScrollArea className="w-full">
        <ul className="flex gap-4 p-1 pb-4">
          <AnimatePresence initial={false}>
            {favorites.map((city) => (
              <m.li
                key={city.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <FavoriteCityCard city={city} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
