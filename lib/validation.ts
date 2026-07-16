import { z } from "zod";

export const createPotSchema = z.object({
  title: z.string().trim().min(3).max(80),
  description: z.string().trim().max(1000).optional(),
  goalAmount: z.number().positive().max(1_000_000).optional(),
  currency: z.string().length(3).default("eur"),
  deadline: z.coerce.date().min(new Date()).optional(),
  organizerEmail: z.string().trim().email(),
  organizerName: z.string().trim().min(1).max(80).optional(),
});

export const contributeSchema = z.object({
  amount: z.number().positive().max(50_000),
  contributorName: z.string().trim().max(80).optional(),
  message: z.string().trim().max(500).optional(),
  photoUrl: z.string().url().optional(),
  showAmount: z.boolean().default(true),
  showMessage: z.boolean().default(true),
});

export const withdrawSchema = z.object({
  tipPercent: z.union([z.literal(0), z.literal(2), z.literal(4)]),
});

export const manageLoginSchema = z.object({
  email: z.string().trim().email(),
});
