import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const componentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "UserProfile", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    uniqueName: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    category: { type: String, required: true, trim: true, index: true },
    subcategory: { type: String, trim: true, default: "" },
    framework: { type: String, required: true, trim: true, index: true },
    styling: { type: String, trim: true, default: "" },
    tags: [{ type: String, trim: true, lowercase: true }],
    previewImage: { type: String, trim: true, default: "" },
    thumbnail: { type: String, trim: true, default: "" },
    demoUrl: { type: String, trim: true, default: "" },
    githubUrl: { type: String, trim: true, default: "" },
    dependencies: [{ type: String, trim: true }],
    code: { type: String, default: "" },
    reactCode: { type: String, default: "" },
    nextCode: { type: String, default: "" },
    typescriptCode: { type: String, default: "" },
    javascriptCode: { type: String, default: "" },
    tailwindCode: { type: String, default: "" },
    cssCode: { type: String, default: "" },
    scssCode: { type: String, default: "" },
    htmlCode: { type: String, default: "" },
    jsonConfig: { type: String, default: "" },
    packageJson: { type: String, default: "" },
    readme: { type: String, default: "" },
    views: { type: Number, default: 0, min: 0 },
    downloads: { type: Number, default: 0, min: 0 },
    likes: { type: Number, default: 0, min: 0 },
    dislikes: { type: Number, default: 0, min: 0 },
    bookmarks: { type: Number, default: 0, min: 0 },
    featured: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: false, index: true },
    draft: { type: Boolean, default: true, index: true },
    seoTitle: { type: String, trim: true, default: "" },
    seoDescription: { type: String, trim: true, default: "" },
    seoKeywords: [{ type: String, trim: true, lowercase: true }],
  },
  {
    collection: "components",
    timestamps: true,
  },
);

componentSchema.index({ title: "text", slug: "text", tags: "text", category: "text", framework: "text" });
componentSchema.index({ userId: 1, createdAt: -1 });

export type ComponentDocument = InferSchemaType<typeof componentSchema> & {
  _id: Schema.Types.ObjectId;
};

export const Component =
  (mongoose.models.Component as Model<ComponentDocument> | undefined) ??
  mongoose.model<ComponentDocument>("Component", componentSchema);
