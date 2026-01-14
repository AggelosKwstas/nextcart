import { z } from "zod";

export const CreateProductSchema = z.object({
  title: z.string().min(2, "Title is too short"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().optional(),
  price: z.coerce.number().min(0.01, "Price must be greater than 0"),
  brandId: z.string().min(1, "Brand is required"),
  categoryId: z.string().min(1, "Category is required"),
  gender: z.string().min(1, "Gender is required"),
  color: z.string().min(1, "Color is required"),
  images: z.array(z.string()).min(1, "At least one image is required"),

  variants: z
    .array(
      z.object({
        size: z.string().min(1, "Size is required"),
        stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
        sku: z.string().min(3, "SKU is required"),
      })
    )
    .min(1, "At least one size variant must be added"),
});
