import { ApiError } from "@/lib/api-response";
import { sanitizeText } from "@/lib/security";
import { UserRepository, type GoogleUserInput } from "@/repositories/user.repository";
import type { UpdateUserInput } from "@/validators/user.validator";

function usernameBaseFromEmail(email: string) {
  const localPart = email.split("@")[0] ?? "user";
  const base = localPart.toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 24);
  return base || "user";
}

export class UserService {
  static async generateUniqueUsername(email: string) {
    const base = usernameBaseFromEmail(email);
    let username = base;
    let suffix = 2;

    while (await UserRepository.exists({ username })) {
      username = `${base}${suffix}`;
      suffix += 1;
    }

    return username;
  }

  static async upsertGoogleUser(input: GoogleUserInput) {
    const email = input.email.toLowerCase();
    const existingUser = await UserRepository.findByEmail(email);

    if (existingUser) {
      return UserRepository.updateGoogleUser(email, {
        googleId: input.googleId,
        displayName: sanitizeText(input.displayName),
        firstName: input.firstName ? sanitizeText(input.firstName) : undefined,
        lastName: input.lastName ? sanitizeText(input.lastName) : undefined,
        profileImage: input.profileImage,
      });
    }

    const username = await this.generateUniqueUsername(email);

    return UserRepository.createGoogleUser({
      ...input,
      email,
      username,
      displayName: sanitizeText(input.displayName),
      firstName: input.firstName ? sanitizeText(input.firstName) : "",
      lastName: input.lastName ? sanitizeText(input.lastName) : "",
      profileImage: input.profileImage ?? "",
    });
  }

  static async findByEmail(email: string) {
    return UserRepository.findByEmail(email);
  }

  static async getCurrentUser(userId: string) {
    const user = await UserRepository.findById(userId);

    if (!user) {
      throw new ApiError(404, "User profile not found.");
    }

    return user;
  }

  static async updateProfile(userId: string, input: UpdateUserInput) {
    if (input.username) {
      const username = input.username.toLowerCase();
      const existing = await UserRepository.findByUsername(username);

      if (existing && existing._id.toString() !== userId) {
        throw new ApiError(409, "Username is already taken.");
      }

      input.username = username;
    }

    const updated = await UserRepository.updateProfile(userId, {
      ...input,
      displayName: input.displayName ? sanitizeText(input.displayName) : input.displayName,
      firstName: input.firstName ? sanitizeText(input.firstName) : input.firstName,
      lastName: input.lastName ? sanitizeText(input.lastName) : input.lastName,
      bio: input.bio ? sanitizeText(input.bio) : input.bio,
    });

    if (!updated) {
      throw new ApiError(404, "User profile not found.");
    }

    return updated;
  }
}
