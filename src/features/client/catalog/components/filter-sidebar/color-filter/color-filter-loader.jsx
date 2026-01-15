import { getAllFilterColors } from "@/features/client/catalog/api/queries";
import ColorFilterGrid from "./color-filter-grid";

export default async function ColorFilterLoader() {
  const colors = await getAllFilterColors();

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-bold text-sm">Colors</h3>
      <ColorFilterGrid colors={colors} />
    </div>
  );
}
