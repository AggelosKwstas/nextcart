"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { mapProductCategoryId } from "../api/actions";

export function ProductCard({
  isHoverLinkEnabled,
  product,
  onRemove,
  isPending,
  subtitle,
  secondaryText,
  className,
}) {
  const router = useRouter();

  return (
    <div
      className={cn(
        "flex gap-4 p-3 border rounded-lg hover:bg-accent/50 transition-colors group",
        isHoverLinkEnabled && "hover:cursor-pointer",
        className,
      )}
      onClick={async () => {
        if (isHoverLinkEnabled) {
          const category = await mapProductCategoryId(product.categoryId);
          router.push(
            `/client/catalog/${category.data.name.toLowerCase()}/${product.slug}`,
          );
        }
      }}
    >
      <div className="relative w-16 h-16 rounded overflow-hidden shrink-0">
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="space-y-0.5">
          <p className="font-medium text-sm truncate">{product.title}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {secondaryText && (
          <p className="text-xs text-muted-foreground">{secondaryText}</p>
        )}
      </div>

      <div className="flex flex-col justify-between items-end shrink-0">
        <p className="font-semibold text-sm whitespace-nowrap">
          €{product.price.toFixed(2)}
        </p>
        <Button
          onClick={onRemove}
          disabled={isPending}
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
        >
          {isPending ? (
            <Spinner className="h-4 w-4" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
        </Button>
      </div>
    </div>
  );
}
