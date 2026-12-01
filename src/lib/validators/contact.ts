import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name (2–100 characters).").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[0-9+()\[\]\s.\-]{7,30}$/, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(10, "Please describe your message in 10–5000 characters.").max(5000),
  honeypot: z.string().optional(),
  formTimeMs: z.number().int().optional(),
  website: z.string().optional(),
  source: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
