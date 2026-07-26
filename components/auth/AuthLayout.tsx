import type { ReactNode } from "react";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-[calc(100vh-8rem)] overflow-hidden bg-[#07080d] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mesh-scene" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-14rem)] w-full max-w-7xl items-center justify-center">
        {children}
      </div>
    </main>
  );
}
