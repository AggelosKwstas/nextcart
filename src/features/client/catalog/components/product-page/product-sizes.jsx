import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function ProductSizes({
  variants,
  setSelectedSize,
  selectedSize,
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">Sizes</p>
      <ToggleGroup type="single" variant="outline" size="lg">
        {variants.map(
          (variant) =>
            variant.stock > 0 && (
              <ToggleGroupItem
                data-testid="size-button"
                key={variant.size}
                value={variant.size}
                onClick={() => {
                  if (selectedSize === variant.size) {
                    setSelectedSize(null);
                    return;
                  }
                  setSelectedSize(variant.size);
                }}
              >
                {variant.size}
              </ToggleGroupItem>
            ),
        )}
      </ToggleGroup>
    </div>
  );
}
