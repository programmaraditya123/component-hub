"use client";

import { useSearchParams } from "next/navigation";

const messages: Record<string, string> = {
  database:
    "Google verified you, but ComponentHub could not connect to MongoDB to create your profile. Check MONGODB_URI in .env.local.",
  AccessDenied:
    "Sign in was denied. Check your MongoDB connection and Google OAuth settings.",
  OAuthSignin: "Google sign in could not start. Check your Google OAuth client settings.",
  OAuthCallback: "Google sign in could not finish. Check your Google OAuth redirect URI.",
  Configuration: "Authentication is missing required configuration.",
};

export function AuthErrorNotice() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  if (!error) {
    return null;
  }

  const message = messages[error] ?? "Authentication failed. Please try again.";

  return (
    <div
      role="alert"
      className="mb-5 rounded-lg border border-red-300/20 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-100"
    >
      {message}
    </div>
  );
}
