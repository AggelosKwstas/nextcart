import { z } from "zod";

export const CreateCategorySchema = z.object({
  name: z.string().min(2, "Name is too short"),
  slug: z.string().min(2, "Slug is too short"),
  parentId: z.string().optional(),
});

export const UpdateCategorySchema = CreateCategorySchema.extend({
  name: z.string().min(2, "Name is too short"),
  slug: z.string().min(2, "Slug is too short"),
  parentId: z.string().optional(),
});
