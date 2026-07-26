"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { SearchIcon, SparkIcon } from "@/components/ui/icons";
import { useAuth } from "@/hooks/useAuth";

const primaryItems = [
  ["Dashboard", "/dashboard"],
  ["Upload Component", "/upload"],
  ["My Components", "/dashboard/components"],
  ["Notifications", "/dashboard/notifications"],
  ["Followers", "/dashboard/followers"],
  ["Profile", "/dashboard/profile"],
  ["Settings", "/settings"],
];

type CreatorDashboardShellProps = {
  title: string;
  description: string;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function CreatorDashboardShell({
  title,
  description,
  eyebrow = "Creator Workspace",
  actions,
  children,
}: CreatorDashboardShellProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen((open) => !open);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="min-h-screen bg-[#07080d] text-white">
      <div className="mx-auto grid w-full max-w-[1800px] lg:grid-cols-[280px_1fr]">
        <aside className="sticky top-16 z-30 hidden h-[calc(100vh-4rem)] border-r border-white/10 bg-[#07080d]/88 px-4 py-5 backdrop-blur-2xl lg:block">
          <Link href="/dashboard" className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] p-3">
            <span className="grid size-9 place-items-center rounded-md bg-white text-sm font-black text-black">
              C
            </span>
            <span>
              <span className="block text-sm font-semibold">Creator Studio</span>
              <span className="block text-xs text-white/46">ComponentHub</span>
            </span>
          </Link>

          <nav className="mt-5 grid gap-1 text-sm" aria-label="Creator dashboard">
            {primaryItems.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className={`rounded-md px-3 py-2 transition ${
                  pathname === href
                    ? "bg-white text-black"
                    : "text-white/62 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

        </aside>

        <section className="min-w-0">
          <div className="sticky top-16 z-20 border-b border-white/10 bg-[#07080d]/82 px-4 py-3 backdrop-blur-2xl sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-center gap-2 text-sm text-white/50">
                <Link href="/dashboard" className="hover:text-white">
                  Dashboard
                </Link>
                <span>/</span>
                <span className="text-white/82">{title}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsCommandOpen(true)}
                  className="hidden h-10 min-w-72 items-center gap-3 rounded-md border border-white/10 bg-white/[0.055] px-3 text-left text-sm text-white/42 transition hover:bg-white/[0.08] md:flex"
                >
                  <SearchIcon className="size-4" />
                  Search uploads, profiles, settings...
                  <span className="ml-auto rounded bg-white/10 px-2 py-1 text-xs text-white/38">Ctrl K</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="h-10 rounded-md border border-white/10 bg-white/[0.055] px-3 text-sm text-white/70 transition hover:text-white"
                >
                  {theme === "dark" ? "Dark" : "Light"}
                </button>
                <button
                  type="button"
                  className="h-10 rounded-md border border-white/10 bg-white/[0.055] px-3 text-sm text-white/70 transition hover:text-white"
                >
                  Alerts
                </button>
                <Link
                  href="/dashboard/profile"
                  className="flex h-10 items-center gap-2 rounded-md border border-white/10 bg-white/[0.055] px-2 text-sm text-white/78"
                >
                  <span className="grid size-7 place-items-center rounded-md bg-white text-xs font-black text-black">
                    {(user?.displayName ?? "Creator").slice(0, 1).toUpperCase()}
                  </span>
                  <span className="hidden sm:block">{user?.username || "creator"}</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="px-4 py-8 sm:px-6 lg:px-8">
            <header className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 xl:flex-row xl:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.055] px-3 py-2 text-sm text-sky-100">
                  <SparkIcon className="size-4 text-sky-300" />
                  {eyebrow}
                </div>
                <h1 className="mt-5 text-4xl font-semibold tracking-normal text-white">{title}</h1>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/58">{description}</p>
              </div>
              {actions}
            </header>

            <div className="py-8">{children}</div>
          </div>
        </section>
      </div>

      <Link
        href="/upload"
        className="fixed bottom-5 right-5 z-40 rounded-lg bg-white px-4 py-3 text-sm font-bold text-black shadow-2xl shadow-black/35 transition hover:-translate-y-0.5 hover:bg-sky-100"
      >
        Upload Component
      </Link>

      {isCommandOpen ? <CommandPalette onClose={() => setIsCommandOpen(false)} /> : null}
    </main>
  );
}

function CommandPalette({ onClose }: { onClose: () => void }) {
  const commands = [
    "Upload a new component",
    "Open my components",
    "Filter published components",
    "Filter draft components",
    "Create API key",
    "Open profile",
  ];

  return (
    <div className="fixed inset-0 z-[90] bg-black/55 p-4 backdrop-blur" role="dialog" aria-modal="true">
      <button className="absolute inset-0 cursor-default" type="button" onClick={onClose} aria-label="Close command palette" />
      <div className="relative mx-auto mt-24 max-w-2xl overflow-hidden rounded-lg border border-white/12 bg-[#10131d] shadow-2xl shadow-black/50">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <SearchIcon className="size-5 text-white/42" />
          <input
            autoFocus
            className="h-10 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            placeholder="Type a command or search..."
          />
          <button type="button" onClick={onClose} className="rounded-md px-2 py-1 text-xs text-white/46 hover:text-white">
            Esc
          </button>
        </div>
        <div className="grid gap-1 p-2">
          {commands.map((command) => (
            <button
              key={command}
              type="button"
              className="rounded-md px-3 py-3 text-left text-sm text-white/70 transition hover:bg-white/[0.07] hover:text-white"
            >
              {command}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
