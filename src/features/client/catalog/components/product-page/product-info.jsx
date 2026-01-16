import { HeartCheckbox } from "./heart-toggle";
import { Separator } from "@/components/ui/separator";
import ProductSizes from "@/features/client/catalog/components/product-page/product-sizes";
import { Button } from "@/components/ui/button";
import ProductDescription from "./product-description";
import { ShoppingCart } from "lucide-react";

export default function ProductInfo({ product }) {
  return (
    <div className="w-full h-full flex flex-col gap-5">
      <div className="flex justify-between w-full">
        <h1 className="text-4xl font-bold">{product.title}</h1>
        <HeartCheckbox />
      </div>
      <div className="flex flex-col gap-7">
        <div>
          <h1 className="text-lg font-bold text-muted-foreground">
            {product.brand.name}
          </h1>
          <h1 className="text-lg font-bold text-primary">€{product.price}</h1>
        </div>
        <Separator />
        <ProductSizes variants={product.variants} />
        <Button className="rounded-full">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
        <ProductDescription description={product.description} />
      </div>
    </div>
  );
}
