import { cache } from 'react';
import { requestJson } from '@/src/shared/api';
import {
  type Category,
  checkCategorySchema,
} from '../model/types/categorySchema';

export const getCategoryById = cache(async (id: string) => {
  return requestJson<Category>({
    path: `/categories/${encodeURIComponent(id)}`,
    checkResponseSchema: checkCategorySchema,
    revalidate: 60,
  });
});
