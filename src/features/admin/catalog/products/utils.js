export function getTotalInventory(variants) {
  return variants.reduce((sum, v) => sum + v.stock, 0);
}

export const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
