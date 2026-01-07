import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Ellipsis } from "lucide-react";

function getTotalInventory(variants) {
  return variants.reduce((sum, v) => sum + v.stock, 0);
}

export default function ProductTable({ products }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-bold">Thumbnail</TableHead>
          <TableHead className="font-bold">Product</TableHead>
          <TableHead className="font-bold">Status</TableHead>
          <TableHead className="font-bold">Inventory</TableHead>
          <TableHead className="font-bold">Brand</TableHead>
          <TableHead className="font-bold">Price</TableHead>
          <TableHead className="font-bold">Created At</TableHead>
          <TableHead className="font-bold">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id}>
            <TableCell>
              <Image
                src={product.images[0]}
                alt={product.title}
                width={50}
                height={50}
              />
            </TableCell>
            <TableCell className="max-w-[150px]">
              <div className="flex flex-col gap-1 justify-center">
                <div>
                  <span className="font-bold ">{product.title}</span>
                </div>
                <div className="flex gap-1">
                  <span className="text-xs text-muted-foreground">
                    {product.category} - {product.gender}
                  </span>
                </div>
              </div>
            </TableCell>
            <TableCell>{product.isArchived ? "Archived" : "Active"}</TableCell>
            <TableCell>{getTotalInventory(product.variants)}</TableCell>
            <TableCell>{product.brand}</TableCell>
            <TableCell>{product.price}</TableCell>
            <TableCell>{product.createdAt.toLocaleString()}</TableCell>
            <TableCell>
              <Button variant="outline" size="icon">
                <Ellipsis />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
