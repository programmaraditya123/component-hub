import Link from "next/link";
import type { HubComponent } from "@/types/component";

export function ComponentCard({ component }: { component: HubComponent }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/20 backdrop-blur">
      <Link href={`/component/${component.slug}`} className="block">
        <div className="relative min-h-48 overflow-hidden border-b border-white/10 bg-[#10131d] p-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(125,211,252,0.28),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(244,114,182,0.22),transparent_32%)]" />
          <div className="relative rounded-lg border border-white/12 bg-black/28 p-4 transition duration-500 group-hover:-translate-y-1">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
            </div>
            <div className="mt-5 grid gap-3">
              <div className="h-4 w-2/3 rounded bg-white/40" />
              <div className="h-16 rounded-md border border-white/10 bg-white/10" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-10 rounded-md bg-sky-300/30" />
                <div className="h-10 rounded-md bg-white/10" />
                <div className="h-10 rounded-md bg-fuchsia-300/20" />
              </div>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-white">{component.title}</h2>
            <span className="rounded bg-white/10 px-2 py-1 text-xs text-white/70">{component.framework}</span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/62">{component.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {component.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded border border-white/10 px-2 py-1 text-xs text-white/58">
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between text-xs text-white/52">
            <span>{component.likes.toLocaleString()} likes</span>
            <span>{component.downloads.toLocaleString()} downloads</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
