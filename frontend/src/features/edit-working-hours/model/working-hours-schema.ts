import { z } from 'zod';

export const editWorkingHoursSchema = z.object({
  id: z.string().trim().min(1, 'Не указан ID места'),
  workingHours: z
    .string()
    .trim()
    .min(3, 'Минимум 3 символа')
    .max(300, 'Максимум 300 символов'),
});

export type EditWorkingHoursState = {
  status: 'idle' | 'error' | 'success';
  message?: string;
  fieldErrors?: Partial<Record<'workingHours', string[]>>;
};

export const initialEditWorkingHoursState: EditWorkingHoursState = {
  status: 'idle',
};
