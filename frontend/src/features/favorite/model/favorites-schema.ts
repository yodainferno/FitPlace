import { z } from 'zod';

export function checkFavoritesSchema(data: unknown): string[] {
  return z.array(z.string().min(1)).parse(data);
}
