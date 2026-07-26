import { creatorComponents } from "@/lib/dashboard-data";

export function AnalyticsDashboard() {
  return (
    <div className="grid gap-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {["Visitors", "Downloads", "Likes", "Bookmarks"].map((label, index) => (
          <article key={label} className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
            <p className="text-sm text-white/48">{label}</p>
            <strong className="mt-3 block text-3xl font-semibold">{["184k", "48.2k", "19.7k", "8.9k"][index]}</strong>
            <span className="mt-2 block text-sm text-emerald-100">+{12 + index * 3}.4% vs last period</span>
          </article>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <article className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
          <h2 className="text-xl font-semibold">Growth</h2>
          <div className="mt-6 grid h-96 grid-cols-16 items-end gap-2 border-b border-white/10 pb-4">
            {[70, 84, 66, 92, 110, 104, 138, 126, 150, 144, 172, 160, 190, 210, 198, 232].map((height, index) => (
              <div key={index} className="rounded-t-md bg-gradient-to-t from-fuchsia-300/25 via-sky-300/40 to-white/80" style={{ height }} />
            ))}
          </div>
        </article>
        <article className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
          <h2 className="text-xl font-semibold">Top Components</h2>
          <div className="mt-4 grid gap-3">
            {creatorComponents.map((component) => (
              <div key={component.slug} className="rounded-md border border-white/10 bg-white/[0.035] p-3">
                <strong className="text-sm">{component.name}</strong>
                <p className="mt-1 text-xs text-white/45">{component.views} views / {component.downloads} downloads</p>
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {["Traffic Sources", "Countries", "Devices"].map((title) => (
          <article key={title} className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
            <h2 className="text-xl font-semibold">{title}</h2>
            <div className="mt-5 grid gap-3 text-sm text-white/58">
              {["Search", "Direct", "Social", "Community"].map((item, index) => (
                <div key={item} className="grid gap-2">
                  <div className="flex justify-between"><span>{item}</span><span>{42 - index * 8}%</span></div>
                  <div className="h-2 rounded bg-white/10"><div className="h-full rounded bg-sky-300" style={{ width: `${42 - index * 8}%` }} /></div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
