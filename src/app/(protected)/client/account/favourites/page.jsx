import FavoriteItems from "@/features/client/favourites/components/favorite-items";
import { getFavouriteProducts } from "@/features/client/favourites/api/queries";
import { Suspense } from "react";
import { getCurrentUserId } from "@/lib/auth-utils";
import Loader from "@/components/loader";

export default async function FavouritesPage() {
  const userId = await getCurrentUserId();

  const data = await getFavouriteProducts(userId);

  const products = data.map((item) => item.product);

  return (
    <Suspense fallback={<Loader />}>
      <FavoriteItems userId={userId} initialProducts={products} />
    </Suspense>
  );
}
