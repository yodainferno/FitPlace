import { z } from 'zod';

const photoSchema = z.object({
  id: z.string().min(1),
  placeId: z.string().min(1),
  url: z.url(),
  caption: z.string().min(1),
});

const photosSchema = z.array(photoSchema);
export type Photo = z.infer<typeof photoSchema>;

export function checkPhotosSchema(data: unknown): Photo[] {
  return photosSchema.parse(data);
}

export function checkPhotoSchema(data: unknown): Photo {
  return photoSchema.parse(data);
}
