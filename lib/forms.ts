import { z } from "zod";

// Shared by the client forms and the API routes, so validation can never drift.

const phone = z
  .string()
  .trim()
  .regex(/^[+\d][\d\s-]{8,16}$/, "Enter a valid phone number");

const contactFields = {
  name: z.string().trim().min(2, "Please enter your name").max(80),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone,
  email: z.string().trim().email("Enter a valid email address"),
  // Honeypot: real users never see or fill this. Accepted here so the API can silently drop bots.
  website: z.string().max(500).optional(),
};

export const interests = [
  "Mono Cartons",
  "Brochures",
  "Labels & Stickers",
  "Other Packaging Solutions",
  "Special Finishes",
  "Other",
] as const;

export const contactSchema = z.object({
  ...contactFields,
  interest: z.enum(interests, { message: "Choose what you need" }),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
