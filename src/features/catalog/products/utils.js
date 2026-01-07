export function getTotalInventory(variants) {
  return variants.reduce((sum, v) => sum + v.stock, 0);
}
