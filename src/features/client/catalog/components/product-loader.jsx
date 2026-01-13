import { getClientProductsCached } from "@/features/client/catalog/api/queries";
import ProductGrid from "@/features/client/catalog/components/product-grid";
import { ProductProvider } from "@/features/client/catalog/context/product-context";

export default async function ProductLoader() {
  const [clientProducts] = await Promise.all([getClientProductsCached()]);

  return (
    <ProductProvider initialProducts={clientProducts}>
      <ProductGrid />
    </ProductProvider>
  );
}
