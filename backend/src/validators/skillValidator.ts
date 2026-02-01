import { z } from 'zod';
import { SKILL_LEVELS } from '@/config/constants';

export const createSkillSchema = z.object({
  name: z.string().min(2).max(50),
  level: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT']),
});

export const updateSkillSchema = createSkillSchema.partial();

export type CreateSkillDTO = z.infer<typeof createSkillSchema>;
export type UpdateSkillDTO = z.infer<typeof updateSkillSchema>;
