import type { Metadata } from "next";
import { ComponentCard } from "@/components/component/component-card";
import { categories, featuredComponents } from "@/lib/components-data";

export const metadata: Metadata = {
  title: "Browse UI Components",
  description:
    "Browse production-ready React, Next.js, Tailwind, CSS, and Three.js components with live previews and copyable code.",
};

export default function ComponentsPage() {
  return (
    <main className="bg-[#07080d] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-sky-200">Component Library</p>
          <h1 className="mt-3 text-4xl font-semibold">Searchable patterns for modern product teams</h1>
          <p className="mt-4 text-white/62">
            Every component includes preview metadata, implementation notes, SEO content,
            accessibility details, and copyable source.
          </p>
        </div>
        <div id="categories" className="mt-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <a
              key={category}
              href={`/search?q=${encodeURIComponent(category)}`}
              className="rounded-md border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/70 hover:text-white"
            >
              {category}
            </a>
          ))}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featuredComponents.map((component) => (
            <ComponentCard key={component.slug} component={component} />
          ))}
        </div>
      </div>
    </main>
  );
}
