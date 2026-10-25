import { z } from "zod";

import { PHASES, PILLARS } from "@/lib/types";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use an ISO date in YYYY-MM-DD form.");

export const guideFrontmatterSchema = z.object({
  title: z.string().min(5, "Title is too short.").max(90, "Title is too long."),
  description: z
    .string()
    .min(20, "Description should be at least 20 characters.")
    .max(180, "Description should be at most 180 characters."),
  pillar: z.enum(PILLARS),
  phase: z.enum(PHASES),
  order: z.number().int().positive(),
  updated: isoDate,
  tags: z.array(z.string().min(1)).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export type GuideFrontmatterInput = z.input<typeof guideFrontmatterSchema>;
