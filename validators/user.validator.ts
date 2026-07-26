import { z } from "zod";

const urlField = z.url().max(300).or(z.literal("")).optional();

export const updateUserValidator = z
  .object({
    username: z.string().trim().min(3).max(32).regex(/^[a-zA-Z0-9_]+$/).optional(),
    displayName: z.string().trim().min(1).max(80).optional(),
    firstName: z.string().trim().max(50).optional(),
    lastName: z.string().trim().max(50).optional(),
    profileImage: urlField,
    bio: z.string().trim().max(500).optional(),
    website: urlField,
    github: urlField,
    twitter: urlField,
    linkedin: urlField,
  })
  .strict();

export type UpdateUserInput = z.infer<typeof updateUserValidator>;
