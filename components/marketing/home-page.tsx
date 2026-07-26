import Link from "next/link";
import { ComponentCard } from "@/components/component/component-card";
import { SearchIcon, SparkIcon } from "@/components/ui/icons";
import { categories, featuredComponents } from "@/lib/components-data";

const stats = [
  ["18k+", "components"],
  ["2.4m", "monthly previews"],
  ["99", "avg Lighthouse"],
  ["42k", "creators"],
];

const creators = ["Mira Chen", "Nolan Reyes", "Asha Kapoor", "Theo Martin"];

export function HomePage() {
  return (
    <main className="overflow-hidden bg-[#07080d] text-white">
      <section className="relative min-h-[calc(100vh-4rem)] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mesh-scene" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.06] px-3 py-2 text-sm text-sky-100 shadow-2xl shadow-sky-950/30">
              <SparkIcon className="size-4 text-sky-300" />
              Production components, live code, AI-readable docs
            </div>
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
              Build Faster with Production Ready UI Components
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/66">
              Search thousands of polished, accessible, SEO-rich components made by the
              community. Preview, edit, fork, copy, download, and ship from one premium
              component workspace.
            </p>
            <form action="/search" className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
              <label className="relative flex-1">
                <SearchIcon className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-white/42" />
                <span className="sr-only">Search components</span>
                <input
                  name="q"
                  className="h-14 w-full rounded-lg border border-white/12 bg-white/[0.07] pl-12 pr-4 text-white outline-none transition placeholder:text-white/38 focus:border-sky-300/70"
                  placeholder="Try glass button, dashboard chart, Three.js hero..."
                />
              </label>
              <button className="h-14 rounded-lg bg-white px-6 text-sm font-bold text-black transition hover:bg-sky-100">
                Explore Components
              </button>
            </form>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="rounded-lg border border-white/12 px-5 py-3 text-sm font-semibold text-white/84 transition hover:bg-white/10"
              >
                Start Contributing
              </Link>
              <Link
                href="/component/aurora-command-card"
                className="rounded-lg border border-transparent px-5 py-3 text-sm font-semibold text-sky-200 transition hover:bg-sky-300/10"
              >
                View live component
              </Link>
            </div>
            <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(([value, label]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
                  <dt className="text-2xl font-semibold text-white">{value}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-white/42">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative z-10 min-h-[620px]">
            <div className="floating-window left-0 top-4 w-[88%]">
              <PreviewChrome title="Aurora Button Lab" accent="bg-sky-300" />
            </div>
            <div className="floating-window floating-delay right-0 top-52 w-[78%]">
              <PreviewChrome title="Kinetic Pricing" accent="bg-fuchsia-300" />
            </div>
            <div className="floating-window floating-slow left-12 top-[25rem] w-[72%]">
              <PreviewChrome title="Creator Analytics" accent="bg-emerald-300" />
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="border-y border-white/10 bg-white/[0.025] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-sky-200">Featured Categories</p>
              <h2 className="mt-3 text-3xl font-semibold">Expandable coverage for every interface pattern</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/58">
              Browse components by framework, animation style, UX pattern, difficulty, and
              implementation detail.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/search?q=${encodeURIComponent(category)}`}
                className="rounded-md border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/70 transition hover:border-sky-300/50 hover:text-white"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="trending" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-sky-200">Trending This Week</p>
              <h2 className="mt-3 text-3xl font-semibold">Popular components developers are copying now</h2>
            </div>
            <Link href="/components" className="text-sm font-semibold text-sky-200 hover:text-sky-100">
              Browse library
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredComponents.map((component) => (
              <ComponentCard key={component.slug} component={component} />
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-y border-white/10 bg-white/[0.025] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold text-sky-200">Pricing</p>
            <h2 className="mt-3 text-3xl font-semibold">Free discovery, creator-ready monetization</h2>
            <p className="mt-4 text-white/60">
              Start with open community components. Upgrade for private collections, team
              review workflows, analytics, and revenue tooling.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Community", "Pro Studio"].map((plan, index) => (
              <div key={plan} className="rounded-lg border border-white/10 bg-white/[0.055] p-6">
                <h3 className="text-xl font-semibold">{plan}</h3>
                <p className="mt-3 text-4xl font-semibold">{index === 0 ? "$0" : "$19"}</p>
                <p className="mt-4 text-sm leading-6 text-white/58">
                  {index === 0
                    ? "Discover, preview, copy, bookmark, and upload public components."
                    : "Private libraries, creator analytics, approvals, and team collections."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="creators" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold text-sky-200">Top Creators</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {creators.map((creator, index) => (
              <article key={creator} className="rounded-lg border border-white/10 bg-white/[0.05] p-5">
                <div className="grid size-12 place-items-center rounded-md bg-white text-lg font-bold text-black">
                  {creator
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <h3 className="mt-4 font-semibold">{creator}</h3>
                <p className="mt-2 text-sm text-white/54">{12 + index * 7} premium uploads</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function PreviewChrome({ title, accent }: { title: string; accent: string }) {
  return (
    <div className="rounded-lg border border-white/12 bg-white/[0.075] p-4 shadow-2xl shadow-black/35 backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`size-3 rounded-full ${accent}`} />
          <span className="text-sm font-medium text-white/78">{title}</span>
        </div>
        <span className="rounded bg-white/10 px-2 py-1 text-xs text-white/48">Live</span>
      </div>
      <div className="mt-5 grid gap-3">
        <div className="h-20 rounded-lg border border-white/10 bg-gradient-to-br from-white/18 to-white/5" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-12 rounded-md bg-white/10" />
          <div className="h-12 rounded-md bg-sky-300/20" />
          <div className="h-12 rounded-md bg-white/10" />
        </div>
      </div>
    </div>
  );
}
