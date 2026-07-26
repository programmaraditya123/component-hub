"use client";

import Link from "next/link";
import { activityItems, creatorComponents, creatorStats } from "@/lib/dashboard-data";

export function DashboardOverview() {
  return (
    <div className="grid gap-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {creatorStats.map((stat) => (
          <article key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/15">
            <p className="text-sm text-white/50">{stat.label}</p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <strong className="text-3xl font-semibold text-white">{stat.value}</strong>
              <span className="rounded bg-emerald-300/10 px-2 py-1 text-xs text-emerald-100">{stat.detail}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/15">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Performance Overview</h2>
              <p className="mt-1 text-sm text-white/50">Views, downloads, likes, and saves across your library.</p>
            </div>
            <Link href="/dashboard/analytics" className="rounded-md border border-white/10 px-3 py-2 text-sm text-sky-200 hover:bg-sky-300/10">
              Analytics
            </Link>
          </div>
          <div className="mt-6 grid h-72 grid-cols-12 items-end gap-2 border-b border-white/10 pb-4">
            {[42, 58, 51, 74, 68, 92, 80, 102, 94, 118, 132, 126].map((height, index) => (
              <div key={index} className="grid gap-2">
                <div
                  className="rounded-t-md bg-gradient-to-t from-sky-300/35 to-white/80"
                  style={{ height }}
                  aria-label={`Month ${index + 1} performance`}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-3 text-sm text-white/55 sm:grid-cols-3">
            <span>Traffic sources: Search 42%</span>
            <span>Devices: Desktop 71%</span>
            <span>Top country: United States</span>
          </div>
        </article>

        <div className="grid gap-6">
          <article className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
            <h2 className="text-xl font-semibold">Quick Actions</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["Upload Component", "/upload"],
                ["Continue Draft", "/upload?draft=glass-data-grid"],
                ["Review Comments", "/dashboard/comments"],
                ["Edit Profile", "/dashboard/profile"],
              ].map(([label, href]) => (
                <Link key={label} href={href} className="rounded-md border border-white/10 bg-white/[0.045] px-4 py-3 text-sm text-white/75 transition hover:bg-white/[0.08] hover:text-white">
                  {label}
                </Link>
              ))}
            </div>
          </article>

          <article className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <div className="mt-4 grid gap-3">
              {activityItems.map((item) => (
                <div key={item} className="flex gap-3 rounded-md border border-white/10 bg-white/[0.035] p-3 text-sm text-white/65">
                  <span className="mt-1 size-2 rounded-full bg-sky-300" />
                  {item}
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">Trending Components</h2>
            <p className="mt-1 text-sm text-white/50">Components gaining the most momentum this week.</p>
          </div>
          <Link href="/dashboard/components" className="text-sm font-semibold text-sky-200 hover:text-sky-100">
            Manage all
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {creatorComponents.map((component) => (
            <article key={component.slug} className="rounded-lg border border-white/10 bg-[#10131d] p-4">
              <div className="h-28 rounded-md border border-white/10 bg-[radial-gradient(circle_at_25%_20%,rgba(125,211,252,0.28),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))]" />
              <h3 className="mt-4 font-semibold">{component.name}</h3>
              <p className="mt-1 text-sm text-white/48">{component.framework} / {component.category}</p>
              <div className="mt-4 flex justify-between text-xs text-white/45">
                <span>{component.views} views</span>
                <span>{component.downloads} downloads</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
