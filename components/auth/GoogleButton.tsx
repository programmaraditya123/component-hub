"use client";

import { useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export function GoogleButton({ label = "Continue with Google" }: { label?: string }) {
  const { loginWithGoogle } = useAuth();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";

  async function handleClick() {
    setIsLoading(true);

    try {
      await loginWithGoogle(callbackUrl);
    } catch {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isLoading}
      aria-busy={isLoading}
      className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-white/12 bg-white px-4 text-sm font-bold text-black shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-sky-100 disabled:cursor-wait disabled:translate-y-0 disabled:opacity-75"
    >
      {isLoading ? <Spinner /> : <GoogleIcon />}
      <span>{isLoading ? "Connecting..." : label}</span>
    </button>
  );
}

export function LoadingButton({ children, isLoading }: { children: ReactNode; isLoading: boolean }) {
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      aria-busy={isLoading}
      className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] px-4 text-sm font-semibold text-white/38"
    >
      {isLoading && <Spinner />}
      {children}
    </button>
  );
}

function Spinner() {
  return (
    <span
      className="size-4 animate-spin rounded-full border-2 border-black/20 border-t-black"
      aria-hidden="true"
    />
  );
}

function GoogleIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.6-.2-2.3H12v4.4h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8.1Z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1a6.5 6.5 0 0 1-6.1-4.5H2.2v2.8A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.9 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.2a11 11 0 0 0 0 9.8l3.7-2.8Z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A10.5 10.5 0 0 0 12 1 11 11 0 0 0 2.2 7.1l3.7 2.8A6.5 6.5 0 0 1 12 5.4Z" />
    </svg>
  );
}
