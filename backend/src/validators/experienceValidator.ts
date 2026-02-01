import { z } from 'zod';

export const createExperienceSchema = z.object({
  company: z.string().min(2).max(100),
  position: z.string().min(2).max(100),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  description: z.string().max(1000).optional(),
});

export const updateExperienceSchema = createExperienceSchema.partial();

export type CreateExperienceDTO = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceDTO = z.infer<typeof updateExperienceSchema>;
