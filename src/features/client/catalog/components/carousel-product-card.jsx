import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { mapProductCategoryId } from "@/features/client/cart/api/actions";

export async function CarouselProductCard({ product }) {
  const category = await mapProductCategoryId(product.categoryId);

  return (
    <Link
      href={`/client/catalog/${category?.data?.name.toLowerCase()}/${product.slug}`}
      className="block h-full group"
    >
      <Card className="h-full border-0 shadow-none bg-transparent">
        <CardContent className="p-0">
          <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-muted/50 mb-3">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div className="space-y-1 px-1">
            <h3 className="font-semibold truncate group-hover:text-primary transition-colors">
              {product.title}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {product.description}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="font-bold">{product.price} €</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
