import { ApiError } from "@/lib/api-response";
import { assertObjectId, normalizeSlug, sanitizeText } from "@/lib/security";
import { ComponentRepository } from "@/repositories/component.repository";
import { UserRepository } from "@/repositories/user.repository";
import type {
  ComponentListInput,
  ComponentPreviewInput,
  CreateComponentInput,
  PublishComponentInput,
  SearchInput,
  UpdateComponentInput,
} from "@/validators/component.validator";

function normalizeStringArray(values: string[] = []) {
  return [...new Set(values.map((value) => sanitizeText(value).toLowerCase()).filter(Boolean))];
}

function sanitizeComponentInput<T extends CreateComponentInput | UpdateComponentInput>(input: T): T {
  return {
    ...input,
    title: input.title ? sanitizeText(input.title) : input.title,
    description: input.description ? sanitizeText(input.description) : input.description,
    category: input.category ? sanitizeText(input.category) : input.category,
    framework: input.framework ? sanitizeText(input.framework) : input.framework,
    subcategory: input.subcategory ? sanitizeText(input.subcategory) : input.subcategory,
    styling: input.styling ? sanitizeText(input.styling) : input.styling,
    tags: input.tags ? normalizeStringArray(input.tags) : input.tags,
    dependencies: input.dependencies ? normalizeStringArray(input.dependencies) : input.dependencies,
    seoTitle: input.seoTitle ? sanitizeText(input.seoTitle) : input.seoTitle,
    seoDescription: input.seoDescription ? sanitizeText(input.seoDescription) : input.seoDescription,
    seoKeywords: input.seoKeywords ? normalizeStringArray(input.seoKeywords) : input.seoKeywords,
  };
}

function detectDependencies(input: Partial<CreateComponentInput | UpdateComponentInput | ComponentPreviewInput>) {
  const source = [
    input.reactCode,
    input.nextCode,
    input.typescriptCode,
    input.javascriptCode,
    input.tailwindCode,
  ]
    .filter(Boolean)
    .join("\n");
  const detected = Array.from(source.matchAll(/from\s+["']([^."'][^"']*)["']/g)).map((match) => match[1]);
  return [...new Set([...(input.dependencies ?? []), ...detected].filter(Boolean))];
}

export class ComponentService {
  static async create(userId: string, input: CreateComponentInput) {
    assertObjectId(userId, "userId");

    const sanitized = sanitizeComponentInput(input);
    const slug = normalizeSlug(sanitized.slug ?? sanitized.title);
    const uniqueName = normalizeSlug(sanitized.uniqueName ?? sanitized.title);

    if (!slug || !uniqueName) {
      throw new ApiError(422, "A valid title or slug is required.");
    }

    const existing = await ComponentRepository.findBySlugPlain(slug);

    if (existing) {
      throw new ApiError(409, "Component slug is already in use.");
    }

    const component = await ComponentRepository.create({
      ...sanitized,
      userId,
      slug,
      uniqueName,
      tags: sanitized.tags ?? [],
      seoKeywords: sanitized.seoKeywords ?? [],
      dependencies: detectDependencies(sanitized),
      published: sanitized.published ?? false,
      draft: sanitized.draft ?? !sanitized.published,
      featured: sanitized.featured ?? false,
    });

    await UserRepository.incrementComponentCount(userId, 1);

    return component;
  }

  static async update(componentId: string, userId: string, input: UpdateComponentInput) {
    assertObjectId(componentId, "component id");
    assertObjectId(userId, "userId");

    const component = await ComponentRepository.findById(componentId);

    if (!component) {
      throw new ApiError(404, "Component not found.");
    }

    if (component.userId.toString() !== userId) {
      throw new ApiError(403, "You can only update your own components.");
    }

    const sanitized = sanitizeComponentInput(input);

    return ComponentRepository.updateById(componentId, {
      ...sanitized,
      dependencies: detectDependencies(sanitized),
    });
  }

  static async delete(componentId: string, userId: string) {
    assertObjectId(componentId, "component id");
    assertObjectId(userId, "userId");

    const component = await ComponentRepository.findById(componentId);

    if (!component) {
      throw new ApiError(404, "Component not found.");
    }

    if (component.userId.toString() !== userId) {
      throw new ApiError(403, "You can only delete your own components.");
    }

    const deleted = await ComponentRepository.deleteById(componentId);

    if (deleted) {
      await UserRepository.incrementComponentCount(userId, -1);
    }

    return { deleted: Boolean(deleted) };
  }

  static async getBySlug(slug: string) {
    const normalizedSlug = normalizeSlug(slug);
    const component = await ComponentRepository.incrementViews(normalizedSlug);

    if (!component) {
      throw new ApiError(404, "Component not found.");
    }

    const related = await ComponentRepository.related(
      component._id.toString(),
      component.category,
      component.tags,
    );

    return {
      component,
      author: component.userId,
      relatedComponents: related,
    };
  }

  static async list(input: ComponentListInput) {
    return ComponentRepository.list(input);
  }

  static async getUserComponents(userId: string) {
    assertObjectId(userId, "userId");
    return ComponentRepository.findByUserId(userId);
  }

  static async getOwnedComponent(componentId: string, userId: string) {
    assertObjectId(componentId, "component id");
    assertObjectId(userId, "userId");

    const component = await ComponentRepository.findById(componentId);

    if (!component) {
      throw new ApiError(404, "Component not found.");
    }

    if (component.userId.toString() !== userId) {
      throw new ApiError(403, "You can only view your own unpublished components.");
    }

    return ComponentRepository.findByIdPopulated(componentId);
  }

  static async publish(userId: string, input: PublishComponentInput) {
    assertObjectId(input.id, "component id");
    assertObjectId(userId, "userId");

    const component = await ComponentRepository.findById(input.id);

    if (!component) {
      throw new ApiError(404, "Component not found.");
    }

    if (component.userId.toString() !== userId) {
      throw new ApiError(403, "You can only publish your own components.");
    }

    return ComponentRepository.updateById(input.id, {
      published: input.published,
      draft: !input.published,
    });
  }

  static async preview(input: ComponentPreviewInput) {
    return {
      ...input,
      dependencies: detectDependencies(input),
    };
  }

  static async search(input: SearchInput) {
    return ComponentRepository.search({
      ...input,
      q: sanitizeText(input.q),
    });
  }
}
