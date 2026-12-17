import { z } from 'zod';

export const editPlaceSchema = z.object({
  id: z.string().trim().min(1, 'Не указан ID места'),
  name: z
    .string()
    .trim()
    .min(3, 'Минимум 3 символа')
    .max(120, 'Максимум 120 символов'),
  description: z
    .string()
    .trim()
    .min(10, 'Минимум 10 символов')
    .max(2000, 'Максимум 2000 символов'),
});

export type EditPlaceState = {
  status: 'idle' | 'error' | 'success';
  message?: string;
  fieldErrors?: Partial<Record<'name' | 'description', string[]>>;
};

export const initialEditPlaceState: EditPlaceState = { status: 'idle' };
