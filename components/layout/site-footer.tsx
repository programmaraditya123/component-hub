"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const appShellPrefixes = ["/dashboard", "/upload", "/settings", "/profile/edit"];

export function SiteFooter() {
  const pathname = usePathname();
  const isAppShellRoute = appShellPrefixes.some((prefix) => pathname.startsWith(prefix));

  if (isAppShellRoute) {
    return null;
  }

  return (
    <footer className="border-t border-white/10 bg-[#07080d]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-sm text-white/60 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="grid size-8 place-items-center rounded-md bg-white text-sm font-black text-black">
              C
            </span>
            <span className="font-semibold">ComponentHub</span>
          </div>
          <p className="mt-4 max-w-sm leading-6">
            Premium community UI components with live previews, editable code, structured metadata,
            and developer-grade search.
          </p>
        </div>
        {[
          ["Explore", "Components", "Categories", "Trending", "Creators"],
          ["Platform", "Upload", "Dashboard", "Admin", "Analytics"],
          ["Resources", "SEO guide", "AEO exports", "RSS", "Sitemap"],
        ].map(([title, ...items]) => (
          <div key={title}>
            <h2 className="text-sm font-semibold text-white">{title}</h2>
            <div className="mt-4 grid gap-3">
              {items.map((item) => (
                <Link key={item} href="/" className="hover:text-white">
                  {item}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
