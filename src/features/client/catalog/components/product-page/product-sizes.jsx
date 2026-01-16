import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function ProductSizes({ variants }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">Sizes</p>
      <ToggleGroup type="single" variant="outline" size="lg">
        {variants.map((variant) => (
          <ToggleGroupItem key={variant.size} value={variant.size}>
            {variant.size}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
