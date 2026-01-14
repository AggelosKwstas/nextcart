import { getCategoryWithProducts } from "@/features/client/catalog/api/queries";
import ProductsGrid from "@/features/client/catalog/components/products-grid";
import { notFound } from "next/navigation";

export default async function ClientCatalogSlugPage({ params }) {
  const { slug } = await params;
  const category = await getCategoryWithProducts(slug);

  if (!category) {
    notFound();
  }

  console.log(category);

  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">{category.name}</h1>
        <p className="text-muted-foreground mt-2">
          {category.childProducts?.length || 0} products found
        </p>
      </div>

      <ProductsGrid products={category.childProducts} categorySlug={slug} />
    </div>
  );
}
