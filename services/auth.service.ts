"use client";

import { signIn, signOut } from "next-auth/react";
import type { AuthUser } from "@/types/auth";

type CurrentUserResponse = {
  success: boolean;
  message: string;
  data?: {
    user?: {
      _id?: string;
      id?: string;
      email: string;
      username: string;
      displayName: string;
      profileImage?: string;
      role?: "user" | "admin";
    };
  };
};

export class AuthService {
  static async getCurrentUser(signal?: AbortSignal): Promise<AuthUser | null> {
    const response = await fetch("/api/user/me", {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" },
      signal,
    });

    if (response.status === 401) {
      return null;
    }

    if (!response.ok) {
      throw new Error("Unable to load your session.");
    }

    const payload = (await response.json()) as CurrentUserResponse;
    const user = payload.data?.user;

    if (!payload.success || !user) {
      return null;
    }

    return {
      id: user.id ?? user._id ?? "",
      email: user.email,
      username: user.username,
      displayName: user.displayName,
      profileImage: user.profileImage,
      role: user.role ?? "user",
    };
  }

  static async continueWithGoogle(callbackUrl = "/dashboard") {
    await signIn("google", { callbackUrl, redirect: true });
  }

  static async logout(callbackUrl = "/") {
    await signOut({ callbackUrl, redirect: true });
  }
}
