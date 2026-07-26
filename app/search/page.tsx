import type { Metadata } from "next";
import { ComponentCard } from "@/components/component/component-card";
import { searchComponents } from "@/lib/components-data";

export const metadata: Metadata = {
  title: "Search Components",
  description: "Search UI components by name, tag, category, animation style, framework, author, and popularity.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = searchComponents(q);

  return (
    <main className="min-h-[70vh] bg-[#07080d] px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-4xl font-semibold">Search components</h1>
        <form className="mt-6 flex max-w-2xl gap-3">
          <input
            name="q"
            defaultValue={q}
            className="h-12 flex-1 rounded-lg border border-white/12 bg-white/[0.07] px-4 text-white outline-none focus:border-sky-300/70"
            placeholder="Search by tag, framework, author, category..."
          />
          <button className="rounded-lg bg-white px-5 text-sm font-bold text-black">Search</button>
        </form>
        <p className="mt-5 text-sm text-white/54">
          {results.length} result{results.length === 1 ? "" : "s"}
          {q ? ` for "${q}"` : ""}
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {results.map((component) => (
            <ComponentCard key={component.slug} component={component} />
          ))}
        </div>
      </div>
    </main>
  );
}
