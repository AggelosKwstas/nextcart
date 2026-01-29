import { z } from "zod";

export const CreateCategorySchema = z.object({
  name: z.string().min(2, "Name is too short"),
  slug: z.string().min(2, "Slug is too short"),
  parentId: z
    .string()
    .nullable()
    .optional()
    .transform((val) => val || undefined),
  image: z
    .string()
    .nullable()
    .optional()
    .transform((val) => val || undefined),
});

export const UpdateCategorySchema = CreateCategorySchema.extend({
  id: z.string().uuid(),
});
