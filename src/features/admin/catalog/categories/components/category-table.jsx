"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCategoryContext } from "@/features/admin/catalog/categories/context/category-context";
import CategoryActions from "./category-actions";

export default function CategoryTable() {
  const { categories } = useCategoryContext();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-bold">ID</TableHead>
          <TableHead className="font-bold">Name</TableHead>
          <TableHead className="font-bold">Created At</TableHead>
          <TableHead className="text-right font-bold w-12">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories.map((category) => (
          <TableRow key={category.id}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              category-{category.id.slice(-5)}
            </TableCell>
            <TableCell className="font-medium">{category.name}</TableCell>
            <TableCell>
              {new Date(category.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell className="text-right">
              <CategoryActions category={category} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
