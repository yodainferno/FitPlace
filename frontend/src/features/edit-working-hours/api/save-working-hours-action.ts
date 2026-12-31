'use server';

import { revalidatePath, updateTag } from 'next/cache';

import { updateWorkingHours } from './update-working-hours';
import {
  editWorkingHoursSchema,
  type EditWorkingHoursState,
} from '../model/working-hours-schema';
import { isModerator } from '@/src/shared/api/index.server';

export async function saveWorkingHoursAction(
  _previousState: EditWorkingHoursState,
  formData: FormData,
): Promise<EditWorkingHoursState> {
  if (!(await isModerator())) {
    return {
      status: 'error',
      message: 'Нет доступа',
    };
  }

  const parsed = editWorkingHoursSchema.safeParse({
    id: formData.get('id'),
    workingHours: formData.get('working-hours'),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;
    return {
      status: 'error',
      message: errors.id?.[0] ?? 'Проверьте поля формы',
      fieldErrors: { workingHours: errors.workingHours },
    };
  }

  const { id, workingHours } = parsed.data;
  const result = await updateWorkingHours(id, { workingHours });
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
