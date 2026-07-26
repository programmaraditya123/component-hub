import { FilterQuery } from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { UserProfile, type UserProfileDocument } from "@/models/UserProfile";
import type { UpdateUserInput } from "@/validators/user.validator";

export type GoogleUserInput = {
  googleId?: string;
  email: string;
  displayName: string;
  firstName?: string;
  lastName?: string;
  profileImage?: string;
};

export class UserRepository {
  static async findById(id: string) {
    await connectToDatabase();
    return UserProfile.findById(id).lean();
  }

  static async findByEmail(email: string) {
    await connectToDatabase();
    return UserProfile.findOne({ email: email.toLowerCase() }).lean();
  }

  static async findByUsername(username: string) {
    await connectToDatabase();
    return UserProfile.findOne({ username: username.toLowerCase() }).lean();
  }

  static async exists(filter: FilterQuery<UserProfileDocument>) {
    await connectToDatabase();
    return UserProfile.exists(filter);
  }

  static async createGoogleUser(input: GoogleUserInput & { username: string }) {
    await connectToDatabase();
    return UserProfile.create({
      ...input,
      email: input.email.toLowerCase(),
      username: input.username.toLowerCase(),
      isVerified: true,
    });
  }

  static async updateGoogleUser(email: string, input: Partial<GoogleUserInput>) {
    await connectToDatabase();
    return UserProfile.findOneAndUpdate(
      { email: email.toLowerCase() },
      { $set: input },
      { new: true, runValidators: true },
    ).lean();
  }

  static async updateProfile(userId: string, input: UpdateUserInput) {
    await connectToDatabase();
    return UserProfile.findByIdAndUpdate(
      userId,
      { $set: input },
      { new: true, runValidators: true },
    ).lean();
  }

  static async incrementComponentCount(userId: string, amount: 1 | -1) {
    await connectToDatabase();
    return UserProfile.findByIdAndUpdate(userId, { $inc: { totalComponents: amount } });
  }
}
