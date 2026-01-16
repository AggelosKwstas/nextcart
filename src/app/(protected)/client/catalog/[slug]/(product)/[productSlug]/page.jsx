import { getProductBySlug } from "@/features/client/catalog/api/queries";
import ProductCarousel from "@/features/client/catalog/components/product-page/product-carousel";
import ProductInfo from "@/features/client/catalog/components/product-page/product-info";

export default async function ProductPage({ params }) {
  const { slug, productSlug } = await params;
  const product = await getProductBySlug(productSlug);

  console.log("debugging product");
  console.log(product);

  return (
    <div className="mx-auto max-w-7xl px-4">
      <div className="flex flex-col md:flex-row gap-20">
        <ProductCarousel images={product.images} />
        <ProductInfo product={product} />
      </div>
    </div>
  );
}
