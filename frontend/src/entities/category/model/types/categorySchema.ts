import { z } from 'zod';

const categorySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().nullable(),
});

const categoriesSchema = z.array(categorySchema);
export type Category = z.infer<typeof categorySchema>;

export function checkCategoriesSchema(data: unknown): Category[] {
  return categoriesSchema.parse(data);
}

export function checkCategorySchema(data: unknown): Category {
  return categorySchema.parse(data);
}
