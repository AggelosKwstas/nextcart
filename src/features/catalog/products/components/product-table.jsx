import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

function getTotalInventory(variants) {
  return variants.reduce((sum, v) => sum + v.stock, 0);
}

export default function ProductTable({ products }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-bold">Product</TableHead>
          <TableHead className="font-bold">Status</TableHead>
          <TableHead className="font-bold">Category</TableHead>
          <TableHead className="font-bold">Color</TableHead>
          <TableHead className="font-bold">Inventory</TableHead>
          <TableHead className="font-bold">Brand</TableHead>
          <TableHead className="font-bold">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id}>
            <TableCell>{product.title}</TableCell>
            <TableCell>{product.isArchived ? "Archived" : "Active"}</TableCell>
            <TableCell>{product.category}</TableCell>
            <TableCell>{product.color}</TableCell>
            <TableCell>{getTotalInventory(product.variants)}</TableCell>
            <TableCell>{product.brand}</TableCell>
            <TableCell>
              <Button variant="outline" size="sm">
                Edit
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
