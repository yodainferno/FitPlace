import { z } from 'zod';

export function checkFavoritesSchema(data: unknown): string[] {
  return z.array(z.string().min(1)).parse(data);
}

const updateFavoriteResponseSchema = z.object({
  placeId: z.string().min(1),
  isFavorite: z.boolean(),
});
export type UpdateFavoriteResponseType = z.infer<
  typeof updateFavoriteResponseSchema
>;

export function checkUpdateFavoriteSchema(
  data: unknown,
): UpdateFavoriteResponseType {
  return updateFavoriteResponseSchema.parse(data);
}
