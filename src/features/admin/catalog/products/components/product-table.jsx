import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { getTotalInventory } from "@/features/admin/catalog/products/utils";
import ProductActions from "./product-actions";

export default function ProductTable({ products, categories, brands }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-bold">ID</TableHead>
          <TableHead className="font-bold">Slug</TableHead>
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
            <TableCell className="font-mono text-xs text-muted-foreground">
              product-{product.id.slice(-5)}
            </TableCell>
            <TableCell>{product.slug}</TableCell>
            <TableCell>
              <Image
                src={product.images[0]}
                alt={product.title}
                width={50}
                height={50}
              />
            </TableCell>
            <TableCell>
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
            <TableCell>{product.brand.name}</TableCell>
            <TableCell>{product.price}</TableCell>
            <TableCell>{product.createdAt.toLocaleString()}</TableCell>
            <TableCell>
              <ProductActions
                product={product}
                categories={categories}
                brands={brands}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
