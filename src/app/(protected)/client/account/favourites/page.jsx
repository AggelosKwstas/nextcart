import FavoriteItems from "@/features/client/favourites/components/favorite-items";
import Loader from "@/features/client/favourites/components/loader";
import { getFavouriteProducts } from "@/features/client/favourites/api/queries";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { Suspense } from "react";

export default async function FavouritesPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id;

  const data = await getFavouriteProducts(userId);

  const products = data.map((item) => item.product);

  return (
    <Suspense fallback={<Loader />}>
      <FavoriteItems userId={userId} initialProducts={products} />
    </Suspense>
  );
}
