"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useParams } from "next/navigation";

export default function ProductCard({ product, index }) {
  const { slug } = useParams();
  const mainImage = product.images?.[0] || "https://placehold.co/400x500";
  const totalStock =
    product.variants?.reduce((sum, v) => sum + v.stock, 0) || 0;
  const isLowStock = totalStock > 0 && totalStock < 5;
  const isOutOfStock = totalStock === 0;

  return (
    <Link
      href={`/client/catalog/${slug}/${product.slug}`}
      className="group block h-full"
      data-testid="product-card"
    >
      <article className="h-full flex flex-col bg-card rounded-xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1">
        <div className="relative aspect-4/5 overflow-hidden bg-muted">
          <Image
            src={mainImage}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={index < 4}
          />

          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isOutOfStock && (
              <Badge variant="destructive" className="text-xs">
                Out of Stock
              </Badge>
            )}
            {isLowStock && (
              <Badge
                variant="secondary"
                className="text-xs bg-amber-500/90 text-white border-0"
              >
                Low Stock
              </Badge>
            )}
          </div>

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              data-testid="product-brand"
            >
              {product.brand?.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.category?.name}
            </span>
          </div>

          <h3
            className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors"
            data-testid="product-title"
          >
            {product.title}
          </h3>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{product.gender}</span>
          </div>

          <div className="mt-auto pt-2 flex items-center justify-between">
            <span
              className="text-lg font-bold text-primary"
              data-testid="product-price"
            >
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.variants?.length || 0} sizes
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
