import { z } from "zod";

export const BrandSchema = z.object({
  name: z.string().min(2, "Title is too short"),
  description: z.string().optional(),
  logo: z.string().optional(),
});
