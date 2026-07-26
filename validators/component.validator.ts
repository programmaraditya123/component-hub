import { z } from "zod";

const optionalUrl = z.url().max(500).or(z.literal("")).optional();
const stringArray = z.array(z.string().trim().min(1).max(80)).max(30).default([]);
const codeField = z.string().max(200_000).optional();

export const createComponentValidator = z
  .object({
    title: z.string().trim().min(3).max(120),
    slug: z.string().trim().min(3).max(140).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    uniqueName: z.string().trim().min(3).max(140).optional(),
    description: z.string().trim().min(20).max(1000),
    category: z.string().trim().min(2).max(80),
    subcategory: z.string().trim().max(80).optional(),
    framework: z.string().trim().min(2).max(80),
    styling: z.string().trim().max(80).optional(),
    tags: stringArray,
    previewImage: optionalUrl,
    thumbnail: optionalUrl,
    demoUrl: optionalUrl,
    githubUrl: optionalUrl,
    dependencies: stringArray,
    code: codeField,
    reactCode: codeField,
    nextCode: codeField,
    typescriptCode: codeField,
    javascriptCode: codeField,
    tailwindCode: codeField,
    cssCode: codeField,
    scssCode: codeField,
    htmlCode: codeField,
    jsonConfig: codeField,
    packageJson: codeField,
    readme: codeField,
    featured: z.boolean().optional(),
    published: z.boolean().optional(),
    draft: z.boolean().optional(),
    seoTitle: z.string().trim().max(120).optional(),
    seoDescription: z.string().trim().max(180).optional(),
    seoKeywords: stringArray,
  })
  .strict();

export const updateComponentValidator = createComponentValidator
  .partial()
  .omit({ slug: true, uniqueName: true, featured: true })
  .refine((value) => Object.keys(value).length > 0, "At least one field is required.");

export const componentPreviewValidator = z
  .object({
    framework: z.string().trim().min(2).max(80),
    styling: z.string().trim().max(80).optional(),
    reactCode: codeField,
    nextCode: codeField,
    typescriptCode: codeField,
    javascriptCode: codeField,
    tailwindCode: codeField,
    cssCode: codeField,
    scssCode: codeField,
    htmlCode: codeField,
    jsonConfig: codeField,
    packageJson: codeField,
    dependencies: stringArray,
  })
  .strict();

export const publishComponentValidator = z
  .object({
    id: z.string().trim().min(1),
    published: z.boolean().default(true),
  })
  .strict();

export const componentListValidator = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  category: z.string().trim().max(80).optional(),
  framework: z.string().trim().max(80).optional(),
  featured: z.coerce.boolean().optional(),
});

export const searchValidator = componentListValidator.extend({
  q: z.string().trim().max(120).default(""),
});

export type CreateComponentInput = z.infer<typeof createComponentValidator>;
export type UpdateComponentInput = z.infer<typeof updateComponentValidator>;
export type ComponentPreviewInput = z.infer<typeof componentPreviewValidator>;
export type PublishComponentInput = z.infer<typeof publishComponentValidator>;
export type ComponentListInput = z.infer<typeof componentListValidator>;
export type SearchInput = z.infer<typeof searchValidator>;
