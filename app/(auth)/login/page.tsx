import Link from "next/link";
import { AuthCard, AuthDivider } from "@/components/auth/AuthCard";
import { AuthErrorNotice } from "@/components/auth/AuthErrorNotice";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthNotice } from "@/components/auth/AuthNotice";
import { GoogleButton, LoadingButton } from "@/components/auth/GoogleButton";

export default function LoginPage() {
  return (
    <AuthLayout>
      <AuthCard
        title="Welcome Back"
        description="Sign in to continue collecting, uploading, and managing production-ready components."
        footerText="New to ComponentHub?"
        footerHref="/signup"
        footerLink="Create an account"
      >
        <AuthErrorNotice />
        <GoogleButton />
        <AuthDivider />
        <div className="grid gap-3">
          <label className="grid gap-2 text-sm font-medium text-white/62">
            Email
            <input
              disabled
              type="email"
              placeholder="Email login coming soon"
              className="h-12 rounded-lg border border-white/10 bg-white/[0.04] px-4 text-sm text-white/42 outline-none placeholder:text-white/30 disabled:cursor-not-allowed"
            />
          </label>
          <LoadingButton isLoading={false}>Email login unavailable</LoadingButton>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 text-sm">
          <span className="text-white/38">Forgot password</span>
          <Link href="/signup" className="font-semibold text-sky-200 transition hover:text-sky-100">
            Create Account
          </Link>
        </div>
        <div className="mt-5">
          <AuthNotice message="Google OAuth redirects through Auth.js and returns you to your dashboard." />
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
