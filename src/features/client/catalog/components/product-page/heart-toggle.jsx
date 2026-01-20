"use client";

import { Heart } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { useFavouriteContext } from "@/features/client/favourites/context/favorites-context";

export function HeartCheckbox({ productId, userId }) {
  const { isFavorite, toggleFavourite, isPending } = useFavouriteContext();

  const isFavourite = isFavorite(productId);

  return (
    <Toggle
      aria-label="Add to favorites"
      className="rounded-full w-10 h-10 data-[state=on]:text-rose-500 group"
      pressed={isFavourite}
      onPressedChange={() => toggleFavourite(userId, productId)}
      disabled={isPending}
    >
      <Heart className="h-5 w-5 group-data-[state=on]:fill-current" />
    </Toggle>
  );
}
