import CategoryLoader from "@/features/client/catalog/components/category-loader";
import LatestProductsCarousel from "@/features/client/catalog/components/latest-products-carousel";
import Footer from "@/features/client/catalog/components/footer";

export default function ClientCatalogPage() {
  return (
    <div className="container mx-auto flex flex-col gap-8 pb-5">
      <CategoryLoader />
      <LatestProductsCarousel />
      <Footer />
    </div>
  );
}
