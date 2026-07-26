"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { SearchIcon } from "@/components/ui/icons";

const navItems = [
  ["Components", "/components"],
  ["Categories", "/components#categories"],
  ["Collections", "/components#collections"],
  ["Trending", "/components#trending"],
  ["Creators", "/components#creators"],
  ["Pricing", "/#pricing"],
  ["Blog", "/#insights"],
];

export function SiteHeader() {
  const { user, isLoading, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07080d]/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="ComponentHub home">
          <span className="grid size-8 place-items-center rounded-md bg-white text-sm font-black text-black">
            C
          </span>
          <span className="hidden text-sm font-semibold text-white sm:block">ComponentHub</span>
        </Link>
        <form action="/search" className="relative hidden flex-1 md:block">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/45" />
          <input
            name="q"
            className="h-10 w-full rounded-md border border-white/10 bg-white/[0.06] pl-10 pr-3 text-sm text-white outline-none transition focus:border-sky-300/60 focus:bg-white/[0.09]"
            placeholder="Search React, Tailwind, Three.js, loaders..."
            aria-label="Search components"
          />
        </form>
        <nav className="hidden items-center gap-4 text-sm text-white/64 lg:flex">
          {navItems.map(([label, href]) => (
            <Link key={label} href={href} className="transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <AuthActions user={user} isLoading={isLoading} onLogout={logout} />
      </div>
    </header>
  );
}

function AuthActions({
  user,
  isLoading,
  onLogout,
}: {
  user: ReturnType<typeof useAuth>["user"];
  isLoading: boolean;
  onLogout: () => Promise<void>;
}) {
  if (isLoading) {
    return (
      <div className="ml-auto flex items-center gap-2" aria-label="Loading session">
        <div className="hidden h-9 w-16 rounded-md bg-white/[0.06] sm:block" />
        <div className="h-9 w-20 rounded-md bg-white/[0.09]" />
      </div>
    );
  }

  if (user) {
    const initials = (user.displayName || user.username || user.email).slice(0, 1).toUpperCase();

    return (
      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/dashboard"
          className="hidden rounded-md px-3 py-2 text-sm text-white/70 transition hover:text-white sm:block"
        >
          Dashboard
        </Link>
        <Link
          href="/settings"
          className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.06] px-2 py-1.5 text-sm text-white/78 transition hover:bg-white/[0.09]"
          aria-label="Open settings"
        >
          {user.profileImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.profileImage} alt="" className="size-7 rounded-md object-cover" />
          ) : (
            <span className="grid size-7 place-items-center rounded-md bg-white text-xs font-black text-black">
              {initials}
            </span>
          )}
          <span className="hidden max-w-24 truncate sm:block">{user.username}</span>
        </Link>
        <button
          type="button"
          onClick={() => void onLogout()}
          className="rounded-md px-3 py-2 text-sm text-white/58 transition hover:text-white"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="ml-auto flex items-center gap-2">
      <Link href="/login" className="hidden rounded-md px-3 py-2 text-sm text-white/70 hover:text-white sm:block">
        Login
      </Link>
      <Link
        href="/signup"
        className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-black transition hover:bg-sky-100"
      >
        Signup
      </Link>
    </div>
  );
}
