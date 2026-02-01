import { z } from 'zod';

export const createProjectSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(10).max(1000).optional(),
  image: z.string().url().optional(),
  technologies: z.array(z.string()).optional(),
  github: z.string().url().optional(),
  demo: z.string().url().optional(),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectDTO = z.infer<typeof createProjectSchema>;
export type UpdateProjectDTO = z.infer<typeof updateProjectSchema>;
