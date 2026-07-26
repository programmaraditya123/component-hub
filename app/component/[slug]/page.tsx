import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CodePanel } from "@/components/component/code-panel";
import { componentJsonLd, siteUrl } from "@/lib/seo";
import { featuredComponents, getComponentBySlug } from "@/lib/components-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return featuredComponents.map((component) => ({ slug: component.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    return {};
  }

  return {
    title: component.title,
    description: component.description,
    keywords: component.tags,
    alternates: {
      canonical: `${siteUrl}/component/${component.slug}`,
    },
    openGraph: {
      title: component.title,
      description: component.description,
      type: "article",
      url: `${siteUrl}/component/${component.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: component.title,
      description: component.description,
    },
  };
}

export default async function ComponentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    notFound();
  }

  return (
    <main className="bg-[#07080d] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(componentJsonLd(component)) }}
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <div className="rounded-lg border border-white/10 bg-[#11131d] p-4 shadow-2xl shadow-black/30">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex gap-2">
                {["Desktop", "Tablet", "Mobile", "Fullscreen"].map((control) => (
                  <button key={control} className="rounded-md bg-white/8 px-3 py-2 text-xs text-white/68">
                    {control}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {["Dark", "Light", "Zoom", "Rotate"].map((control) => (
                  <button key={control} className="rounded-md border border-white/10 px-3 py-2 text-xs text-white/68">
                    {control}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative mt-4 min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-black/30 p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(56,189,248,0.2),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(217,70,239,0.18),transparent_34%)]" />
              <div className="relative mx-auto mt-14 max-w-lg rounded-lg border border-white/12 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-2xl">
                <p className="text-sm text-sky-200">{component.category}</p>
                <h1 className="mt-3 text-3xl font-semibold">{component.title}</h1>
                <p className="mt-4 leading-7 text-white/64">{component.description}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {component.features.slice(0, 3).map((feature) => (
                    <div key={feature} className="rounded-md border border-white/10 bg-white/[0.055] p-3 text-sm text-white/70">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <aside className="rounded-lg border border-white/10 bg-white/[0.055] p-6">
          <p className="text-sm font-semibold text-sky-200">Component</p>
          <h2 className="mt-3 text-4xl font-semibold">{component.title}</h2>
          <p className="mt-4 leading-7 text-white/62">{component.description}</p>
          <dl className="mt-7 grid grid-cols-2 gap-3 text-sm">
            {[
              ["Author", component.author],
              ["Uploaded", component.uploadDate],
              ["Views", component.views.toLocaleString()],
              ["Downloads", component.downloads.toLocaleString()],
              ["Likes", component.likes.toLocaleString()],
              ["Bookmarks", component.bookmarks.toLocaleString()],
              ["Difficulty", component.difficulty],
              ["Framework", component.framework],
              ["License", component.license],
              ["Version", component.version],
            ].map(([label, value]) => (
              <div key={label} className="rounded-md border border-white/10 bg-black/16 p-3">
                <dt className="text-xs uppercase tracking-[0.16em] text-white/38">{label}</dt>
                <dd className="mt-2 text-white/78">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap gap-2">
            {component.tags.map((tag) => (
              <a key={tag} href={`/search?q=${tag}`} className="rounded border border-white/10 px-2 py-1 text-xs text-white/60">
                {tag}
              </a>
            ))}
          </div>
        </aside>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {[
          ["What is this component?", component.description],
          ["When should you use it?", component.useCases.join(", ")],
          ["Accessibility", `WCAG-minded implementation with score ${component.accessibilityScore}.`],
          ["Browser support", component.browserSupport],
          ["Customization", component.customization],
          ["Dependencies", component.dependencies.join(", ")],
        ].map(([title, body]) => (
          <article key={title} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/60">{body}</p>
          </article>
        ))}
      </section>
      <CodePanel code={component.code} />
    </main>
  );
}
