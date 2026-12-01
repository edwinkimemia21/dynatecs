import { z } from "zod";

export const blogPostSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase alphanumeric with hyphens"),
  title: z.string().trim().min(5).max(200),
  excerpt: z.string().trim().min(20).max(500),
  body: z.string().trim().min(50),
  coverImage: z.string().url().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  seoTitle: z.string().max(200).optional().or(z.literal("")),
  seoDesc: z.string().max(500).optional().or(z.literal("")),
  tagSlugs: z.array(z.string()).optional(),
});

export type BlogPostInput = z.infer<typeof blogPostSchema>;
