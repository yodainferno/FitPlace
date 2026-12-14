import { z } from 'zod';

const placeReviewSchema = z.object({
  id: z.string().min(1),
  placeId: z.string().min(1),
  author: z.string().min(1),
  text: z.string().min(1),
  createdAt: z.iso.datetime(),
});

const placeReviewsSchema = z.array(placeReviewSchema);

export type PlaceReview = z.infer<typeof placeReviewSchema>;

export function checkPlaceReviewsSchema(data: unknown): PlaceReview[] {
  return placeReviewsSchema.parse(data);
}
