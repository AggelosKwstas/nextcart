import { z } from "zod";

export const CreateBrandSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  description: z.string().optional(),
  logo: z.string().optional(),
});

export const UpdateBrandSchema = CreateBrandSchema.extend({
  id: z.string().uuid(),
});
