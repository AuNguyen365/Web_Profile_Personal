import { z } from 'zod';

export const createProfileSchema = z.object({
  fullName: z.string().min(2).max(100),
  title: z.string().min(2).max(100),
  bio: z.string().max(500).optional(),
  avatar: z.string().url().optional(),
  phone: z.string().regex(/^[0-9+\-\s()]*$/).optional(),
  location: z.string().max(100).optional(),
  github: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  twitter: z.string().url().optional(),
});

export const updateProfileSchema = createProfileSchema.partial();

export type CreateProfileDTO = z.infer<typeof createProfileSchema>;
export type UpdateProfileDTO = z.infer<typeof updateProfileSchema>;
