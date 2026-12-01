import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name (2–100 characters).").max(100),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+()\[\]\s.\-]{7,30}$/, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  serviceSlug: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please describe your project in 10–5000 characters.").max(5000),
  honeypot: z.string().optional(), // must be empty
  formTimeMs: z.number().int().optional(),
  website: z.string().optional(), // legacy honeypot alias
  source: z.string().max(500).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export const allowedServiceSlugs = [
  "mechanical-engineering",
  "electrical-engineering",
  "industrial-maintenance",
  "cctv-installation",
  "safety-solutions",
  "project-management",
] as const;

export const serviceSlugMap: Record<string, string> = {
  mechanical: "mechanical-engineering",
  "mechanical engineering": "mechanical-engineering",
  electrical: "electrical-engineering",
  "electrical engineering": "electrical-engineering",
  maintenance: "industrial-maintenance",
  "industrial maintenance": "industrial-maintenance",
  cctv: "cctv-installation",
  "cctv & security solutions": "cctv-installation",
  "cctv installation": "cctv-installation",
  safety: "safety-solutions",
  "safety solutions": "safety-solutions",
  "safety & ppe solutions": "safety-solutions",
  "project management": "project-management",
  other: "project-management",
};
