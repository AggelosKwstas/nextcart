import FavoriteItems from "@/features/client/favourites/components/favorite-items";
import Loader from "@/features/client/favourites/components/loader";
import { getFavouriteProducts } from "@/features/client/favourites/api/queries";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { Suspense } from "react";

export default async function FavouritesPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  const data = await getFavouriteProducts(session.user.id);

  const products = data.map((item) => item.product);

  return (
    <Suspense fallback={<Loader />}>
      <FavoriteItems products={products} />
    </Suspense>
  );
}
