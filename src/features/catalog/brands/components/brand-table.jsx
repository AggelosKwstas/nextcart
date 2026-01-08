"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import Image from "next/image";
import { useBrandContext } from "@/features/catalog/brands/context/brand-context";

export default function BrandTable() {
  const { brands } = useBrandContext();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-bold">ID</TableHead>
          <TableHead className="font-bold">Name</TableHead>
          <TableHead className="font-bold">Logo</TableHead>
          <TableHead className="font-bold">Created At</TableHead>
          <TableHead className="text-right font-bold">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {brands.map((brand) => (
          <TableRow key={brand.id}>
            <TableCell className="font-mono text-xs text-muted-foreground">
              {brand.id}
            </TableCell>
            <TableCell className="font-medium">{brand.name}</TableCell>
            <TableCell>
              <div className="relative size-10 rounded-md overflow-hidden border bg-muted">
                {brand.logo ? (
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span>No Logo</span>
                )}
              </div>
            </TableCell>
            <TableCell>
              {new Date(brand.createdAt).toLocaleDateString()}
            </TableCell>
            <TableCell className="text-right">
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="size-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
