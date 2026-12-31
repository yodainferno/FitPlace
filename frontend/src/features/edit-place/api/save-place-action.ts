'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { updatePlace } from './update-place';
import {
  editPlaceSchema,
  type EditPlaceState,
} from '../model/edit-place-schema';
import { isModerator } from '@/src/shared/api/index.server';

export async function savePlaceAction(
  _previousState: EditPlaceState,
  formData: FormData,
): Promise<EditPlaceState> {
  if (!(await isModerator())) {
    return {
      status: 'error',
      message: 'Нет доступа',
    };
  }

  const parsed = editPlaceSchema.safeParse({
    id: formData.get('id'),
    name: formData.get('name'),
    description: formData.get('description'),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return {
      status: 'error',
      message: errors.id?.[0] ?? 'Проверьте поля формы',
      fieldErrors: { name: errors.name, description: errors.description },
    };
  }

  const { id, name, description } = parsed.data;
  const result = await updatePlace(id, { name, description });
  if (result.state !== 'success') {
    return {
      status: 'error',
      message:
        result.state === 'error' && result.status === 404
          ? 'Место больше не существует'
          : 'Не удалось сохранить место. Попробуйте ещё раз.',
    };
  }

  revalidatePath('/categories/[category]', 'page');

  updateTag(`place:${id}`);
  updateTag('places');

  return { status: 'success', message: 'Изменения сохранены' };
}
