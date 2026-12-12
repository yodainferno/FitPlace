import { requestJson } from '@/src/shared/api';
import {
  type Category,
  checkCategoriesSchema,
} from '../model/types/categorySchema';

export async function getCategories() {
  return requestJson<Category[]>({
    path: '/categories',
    checkResponseSchema: checkCategoriesSchema,
  });
}
