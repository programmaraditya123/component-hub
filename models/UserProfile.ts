import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const userProfileSchema = new Schema(
  {
    googleId: { type: String, index: true, sparse: true, trim: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    username: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    displayName: { type: String, required: true, trim: true },
    firstName: { type: String, trim: true, default: "" },
    lastName: { type: String, trim: true, default: "" },
    profileImage: { type: String, trim: true, default: "" },
    bio: { type: String, trim: true, maxlength: 500, default: "" },
    website: { type: String, trim: true, default: "" },
    github: { type: String, trim: true, default: "" },
    twitter: { type: String, trim: true, default: "" },
    linkedin: { type: String, trim: true, default: "" },
    role: { type: String, enum: ["user", "admin"], default: "user", index: true },
    isVerified: { type: Boolean, default: false },
    followers: [{ type: Schema.Types.ObjectId, ref: "UserProfile", default: [] }],
    following: [{ type: Schema.Types.ObjectId, ref: "UserProfile", default: [] }],
    totalComponents: { type: Number, default: 0, min: 0 },
    totalLikes: { type: Number, default: 0, min: 0 },
    totalViews: { type: Number, default: 0, min: 0 },
    bookmarkedComponents: [{ type: Schema.Types.ObjectId, ref: "Component", default: [] }],
  },
  {
    collection: "userprofiles",
    timestamps: true,
  },
);

export type UserProfileDocument = InferSchemaType<typeof userProfileSchema> & {
  _id: Schema.Types.ObjectId;
};

export const UserProfile =
  (mongoose.models.UserProfile as Model<UserProfileDocument> | undefined) ??
  mongoose.model<UserProfileDocument>("UserProfile", userProfileSchema);
