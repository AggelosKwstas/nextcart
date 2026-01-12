import { z } from "zod";

export const CreateCategorySchema = z.object({
  name: z.string().min(2, "Name is too short"),
});

export const UpdateCategorySchema = CreateCategorySchema.extend({
  id: z.string().uuid(),
});
