import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().min(2),
  profession: z.string().min(2),
  bio: z.string().min(10),
  photoUrl: z.string().default(""),
});

export const contactSchema = z.object({
  email: z.string().email(),
  whatsapp: z.string().default(""),
  linkedin: z.string().default(""),
  github: z.string().default(""),
  instagram: z.string().default(""),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string().min(1),
  position: z.string().min(1),
  duration: z.string().min(1),
  description: z.string().min(1),
});

export const projectSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string().min(1),
  techStack: z.array(z.string()),
  link: z.string().default(""),
  imageUrl: z.string().default(""),
});

export const skillSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
});

export const portfolioPayloadSchema = z.object({
  templateId: z.string().min(1),
  profile: profileSchema,
  contact: contactSchema,
  experiences: z.array(experienceSchema),
  projects: z.array(projectSchema),
  skills: z.array(skillSchema),
});
