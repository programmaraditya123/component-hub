import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthErrorNotice } from "@/components/auth/AuthErrorNotice";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthNotice } from "@/components/auth/AuthNotice";
import { GoogleButton } from "@/components/auth/GoogleButton";

export default function SignupPage() {
  return (
    <AuthLayout>
      <AuthCard
        title="Create Your Account"
        description="Join the creator workspace for sharing components, tracking engagement, and building a polished library."
        footerText="Already have an account?"
        footerHref="/login"
        footerLink="Login"
      >
        <AuthErrorNotice />
        <GoogleButton label="Sign up with Google" />
        <p className="mt-5 text-center text-xs leading-5 text-white/46">
          By continuing, you agree to the{" "}
          <Link href="/terms" className="font-semibold text-sky-200 transition hover:text-sky-100">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="font-semibold text-sky-200 transition hover:text-sky-100">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="mt-6">
          <AuthNotice message="Accounts are created automatically after Google verifies your email." />
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
