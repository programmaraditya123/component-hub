import type { FilterQuery } from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { escapeRegex } from "@/lib/security";
import { Component, type ComponentDocument } from "@/models/Component";
import type {
  ComponentListInput,
  CreateComponentInput,
  SearchInput,
  UpdateComponentInput,
} from "@/validators/component.validator";

const authorSelect = "username displayName profileImage bio github twitter linkedin";

export class ComponentRepository {
  static async create(input: CreateComponentInput & { userId: string; slug: string; uniqueName: string }) {
    await connectToDatabase();
    return Component.create(input);
  }

  static async findById(id: string) {
    await connectToDatabase();
    return Component.findById(id);
  }

  static async findByIdPopulated(id: string) {
    await connectToDatabase();
    return Component.findById(id).populate("userId", authorSelect).lean();
  }

  static async findBySlug(slug: string) {
    await connectToDatabase();
    return Component.findOne({ slug, published: true }).populate("userId", authorSelect);
  }

  static async findBySlugPlain(slug: string) {
    await connectToDatabase();
    return Component.findOne({ slug }).lean();
  }

  static async list(input: ComponentListInput) {
    await connectToDatabase();
    const filter: FilterQuery<ComponentDocument> = { published: true };

    if (input.category) filter.category = input.category;
    if (input.framework) filter.framework = input.framework;
    if (typeof input.featured === "boolean") filter.featured = input.featured;

    const skip = (input.page - 1) * input.limit;
    const [items, total] = await Promise.all([
      Component.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(input.limit)
        .populate("userId", authorSelect)
        .lean(),
      Component.countDocuments(filter),
    ]);

    return { items, total, page: input.page, limit: input.limit };
  }

  static async findByUserId(userId: string) {
    await connectToDatabase();
    return Component.find({ userId })
      .sort({ createdAt: -1 })
      .populate("userId", authorSelect)
      .lean();
  }

  static async updateById(id: string, input: UpdateComponentInput) {
    await connectToDatabase();
    return Component.findByIdAndUpdate(id, { $set: input }, { new: true, runValidators: true })
      .populate("userId", authorSelect)
      .lean();
  }

  static async deleteById(id: string) {
    await connectToDatabase();
    return Component.findByIdAndDelete(id).lean();
  }

  static async incrementViews(slug: string) {
    await connectToDatabase();
    return Component.findOneAndUpdate({ slug, published: true }, { $inc: { views: 1 } }, { new: true })
      .populate("userId", authorSelect)
      .lean();
  }

  static async related(componentId: string, category: string, tags: string[]) {
    await connectToDatabase();
    return Component.find({
      _id: { $ne: componentId },
      published: true,
      $or: [{ category }, { tags: { $in: tags } }],
    })
      .sort({ featured: -1, views: -1, createdAt: -1 })
      .limit(6)
      .populate("userId", authorSelect)
      .lean();
  }

  static async search(input: SearchInput) {
    await connectToDatabase();
    const filter: FilterQuery<ComponentDocument> = { published: true };
    const escaped = escapeRegex(input.q);

    if (input.category) filter.category = input.category;
    if (input.framework) filter.framework = input.framework;
    if (typeof input.featured === "boolean") filter.featured = input.featured;
    if (escaped) {
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { title: regex },
        { slug: regex },
        { tags: regex },
        { category: regex },
        { framework: regex },
      ];
    }

    const skip = (input.page - 1) * input.limit;
    const [items, total] = await Promise.all([
      Component.find(filter)
        .sort({ featured: -1, createdAt: -1 })
        .skip(skip)
        .limit(input.limit)
        .populate("userId", authorSelect)
        .lean(),
      Component.countDocuments(filter),
    ]);

    return { items, total, page: input.page, limit: input.limit };
  }
}
