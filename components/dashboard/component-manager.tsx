"use client";

import { useState } from "react";
import { SearchIcon } from "@/components/ui/icons";
import { creatorComponents } from "@/lib/dashboard-data";

export function ComponentManager() {
  const [status, setStatus] = useState<"All" | "Published" | "Draft">("All");
  const filteredComponents =
    status === "All"
      ? creatorComponents
      : creatorComponents.filter((component) => component.status === status);

  return (
    <div className="grid gap-6">
      <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <label className="relative max-w-xl flex-1">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/40" />
            <span className="sr-only">Search components</span>
            <input className="dashboard-input pl-10" placeholder="Search by name, slug, category, tags, framework..." />
          </label>
          <div className="flex flex-wrap gap-2">
            {(["All", "Published", "Draft"] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatus(filter)}
                className={`h-11 rounded-md px-3 text-sm transition ${
                  status === filter
                    ? "bg-white text-black"
                    : "border border-white/10 text-white/62 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
            <button type="button" className="h-11 rounded-md border border-white/10 px-3 text-sm text-white/62 hover:bg-white/[0.07] hover:text-white">
              Newest
            </button>
          </div>
        </div>
      </section>

      <ComponentGrid components={filteredComponents} />
    </div>
  );
}

function ComponentGrid({ components }: { components: typeof creatorComponents }) {
  return (
    <section className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {components.map((component) => (
          <article key={component.slug} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/15">
            <div className="h-40 border-b border-white/10 bg-[radial-gradient(circle_at_25%_20%,rgba(125,211,252,0.25),transparent_35%),radial-gradient(circle_at_82%_8%,rgba(244,114,182,0.18),transparent_30%),rgba(255,255,255,0.08)] p-4">
              <div className="h-full rounded-lg border border-white/12 bg-black/22 p-3">
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-rose-300" />
                  <span className="size-2 rounded-full bg-amber-300" />
                  <span className="size-2 rounded-full bg-emerald-300" />
                </div>
                <div className="mt-5 grid gap-2">
                  <div className="h-3 w-2/3 rounded bg-white/35" />
                  <div className="h-14 rounded-md bg-white/10" />
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-8 rounded bg-sky-300/25" />
                    <div className="h-8 rounded bg-white/10" />
                    <div className="h-8 rounded bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-white">{component.name}</h2>
                  <p className="mt-1 text-sm text-white/48">
                    {component.category} / {component.framework}
                  </p>
                </div>
                <span className={`shrink-0 rounded px-2 py-1 text-xs ${component.status === "Published" ? "bg-emerald-300/10 text-emerald-100" : "bg-amber-300/10 text-amber-100"}`}>
                  {component.status}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-white/48">
                <span>{component.views} views</span>
                <span>{component.downloads} downloads</span>
                <span>{component.likes} likes</span>
                <span>{component.bookmarks} saves</span>
              </div>
              <div className="mt-4 flex gap-2">
                {["Edit", "Preview", "Delete"].map((action) => (
                  <button key={action} type="button" className="rounded-md border border-white/10 px-3 py-2 text-xs text-white/55 hover:bg-white/[0.07] hover:text-white">
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white/48">
        <span>Showing {components.length} of 38 components</span>
        <div className="flex gap-2">
          <button type="button" className="rounded-md border border-white/10 px-3 py-2">Previous</button>
          <button type="button" className="rounded-md border border-white/10 px-3 py-2">Next</button>
        </div>
      </div>
    </section>
  );
}
