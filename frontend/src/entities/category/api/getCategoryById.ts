import { requestJson } from '@/src/shared/api';
import {
  type Category,
  checkCategorySchema,
} from '../model/types/categorySchema';

export async function getCategoryById(id: string) {
  return requestJson<Category>({
    path: `/categories/${id}`,
    checkResponseSchema: checkCategorySchema,
  });
}
