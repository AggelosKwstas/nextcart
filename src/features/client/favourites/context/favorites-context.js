"use client";

import React, {
  createContext,
  useContext,
  useCallback,
  useOptimistic,
  useTransition,
} from "react";
import { toggleFavouriteAction } from "@/features/client/favourites/api/actions";
import { toast } from "sonner";
import { parseActionError } from "@/lib/utils/parse-action-error";

export const FavouriteContext = createContext();

export const FavouriteProvider = ({ initialFavouriteIds = [], children }) => {
  const [optimisticFavouriteIds, toggleOptimisticFavouriteIds] =
    useOptimistic(initialFavouriteIds);
  const [isPending, startTransition] = useTransition();

  const isFavorite = useCallback(
    (productId) => optimisticFavouriteIds.includes(productId),
    [optimisticFavouriteIds],
  );

  const toggleFavourite = useCallback(
    async (userId, productId) => {
      const wasFavorite = isFavorite(productId);

      startTransition(() => {
        toggleOptimisticFavouriteIds((prev) =>
          wasFavorite
            ? prev.filter((id) => id !== productId)
            : [...prev, productId],
        );
      });

      const res = await toggleFavouriteAction(userId, productId);

      if (!res.success) {
        startTransition(() => {
          toggleOptimisticFavouriteIds((prev) =>
            wasFavorite
              ? [...prev, productId]
              : prev.filter((id) => id !== productId),
          );
        });

        toast.error(parseActionError(res.error, "Failed to toggle favourite"));
      }
    },
    [isFavorite, toggleOptimisticFavouriteIds],
  );

  return (
    <FavouriteContext.Provider
      value={{
        optimisticFavouriteIds,
        isFavorite,
        toggleFavourite,
        isPending,
      }}
    >
      {children}
    </FavouriteContext.Provider>
  );
};

export const useFavouriteContext = () => {
  const context = useContext(FavouriteContext);
  if (!context) {
    throw new Error(
      "useFavouriteContext must be used within a FavouriteProvider",
    );
  }
  return context;
};
