import { getProductBySlug } from "@/features/client/catalog/api/queries";
import ProductCarousel from "@/features/client/catalog/components/product-page/product-carousel";
import ProductInfo from "@/features/client/catalog/components/product-page/product-info";
import { FavouriteProvider } from "@/features/client/favourites/context/favorites-context";
import { getFavouriteIds } from "@/features/client/favourites/api/queries";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function ProductPage({ params }) {
  const { slug, productSlug } = await params;
  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id;

  const [product, favouriteIds] = await Promise.all([
    getProductBySlug(productSlug),
    getFavouriteIds(userId),
  ]);

  return (
    <FavouriteProvider initialFavouriteIds={favouriteIds}>
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row gap-20">
          <ProductCarousel images={product.images} />
          <ProductInfo product={product} userId={userId} />
        </div>
      </div>
    </FavouriteProvider>
  );
}
