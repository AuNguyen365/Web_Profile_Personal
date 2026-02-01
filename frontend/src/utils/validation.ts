import { z } from "zod";

// Profile validation
export const createProfileSchema = z.object({
  fullName: z.string().min(2, "Tên quá ngắn").max(100),
  title: z.string().min(2).max(100),
  bio: z.string().min(10).max(500),
  avatar: z.string().url().optional(),
  phone: z.string().optional(),
  location: z.string().optional(),
  github: z.string().url().optional(),
  linkedin: z.string().url().optional(),
  twitter: z.string().url().optional(),
});

export type CreateProfileInput = z.infer<typeof createProfileSchema>;
export type UpdateProfileInput = Partial<CreateProfileInput>;

// Project validation
export const createProjectSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10).max(1000),
  image: z.string().url().optional(),
  technologies: z.array(z.string()).min(1),
  github: z.string().url().optional(),
  demo: z.string().url().optional(),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = Partial<CreateProjectInput>;

// Skill validation
export const createSkillSchema = z.object({
  name: z.string().min(2).max(100),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT"]),
});

export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillInput = Partial<CreateSkillInput>;

// Experience validation
export const createExperienceSchema = z.object({
  company: z.string().min(2).max(100),
  position: z.string().min(2).max(100),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  description: z.string().max(1000).optional(),
});

export type CreateExperienceInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceInput = Partial<CreateExperienceInput>;

// Contact validation
export const contactFormSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(10).max(1000),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
