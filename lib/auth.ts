import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { UserService } from "@/services/user.service";

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
const authSecret = process.env.AUTH_SECRET?.trim();

export const { auth, handlers, signIn, signOut } = NextAuth({
  secret: authSecret || undefined,
  trustHost: true,
  providers: [
    Google({
      clientId: googleClientId || "missing-google-client-id",
      clientSecret: googleClientSecret || "missing-google-client-secret",
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider !== "google" || !profile?.email) {
        return false;
      }

      try {
        await UserService.upsertGoogleUser({
          googleId: profile.sub ?? undefined,
          email: profile.email,
          displayName: profile.name ?? profile.email.split("@")[0],
          firstName: profile.given_name ?? "",
          lastName: profile.family_name ?? "",
          profileImage: profile.picture ?? "",
        });
      } catch (error) {
        console.error("Google sign in failed during user profile sync.", error);
        return "/login?error=database";
      }

      return true;
    },
    async jwt({ token, account, profile }) {
      if (account?.provider === "google" && profile?.email) {
        const user = await UserService.findByEmail(profile.email);

        if (user) {
          token.id = user._id.toString();
          token.role = user.role;
          token.username = user.username;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id);
        session.user.role = token.role as "user" | "admin";
        session.user.username = String(token.username ?? "");
      }

      return session;
    },
  },
  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === "production"
          ? "__Secure-authjs.session-token"
          : "authjs.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
});

export async function requireUser() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    throw new Error("Authentication required.");
  }

  return {
    id: userId,
    role: session.user.role ?? "user",
  };
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== "admin") {
    throw new Error("Admin access required.");
  }

  return user;
}
