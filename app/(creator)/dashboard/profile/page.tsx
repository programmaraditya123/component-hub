import type { Metadata } from "next";
import { CreatorDashboardShell } from "@/components/dashboard/creator-dashboard-shell";

export const metadata: Metadata = {
  title: "Creator Profile",
};

export default function ProfilePage() {
  return (
    <CreatorDashboardShell
      title="Profile"
      description="Manage public identity, social links, portfolio presence, badges, achievements, followers, and platform credibility."
    >
      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
          <div className="h-32 rounded-lg bg-[radial-gradient(circle_at_30%_20%,rgba(125,211,252,0.28),transparent_35%),linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))]" />
          <div className="-mt-10 ml-5 grid size-20 place-items-center rounded-lg border border-white/20 bg-white text-2xl font-black text-black">C</div>
          <h2 className="mt-5 text-2xl font-semibold">Component Creator</h2>
          <p className="mt-2 text-sm leading-6 text-white/55">Frontend engineer crafting production-ready UI components for modern teams.</p>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm">
            {["12.4k Followers", "38 Uploads", "9 Badges"].map((item) => (
              <div key={item} className="rounded-md border border-white/10 bg-white/[0.035] p-3 text-white/62">{item}</div>
            ))}
          </div>
        </section>
        <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
          <h2 className="text-xl font-semibold">Profile Details</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {["Display Name", "Skills", "Website", "GitHub", "LinkedIn", "Twitter", "Portfolio"].map((label) => (
              <label key={label} className="grid gap-2 text-sm font-medium text-white/62">
                {label}
                <input className="dashboard-input" placeholder={label} />
              </label>
            ))}
            <label className="grid gap-2 text-sm font-medium text-white/62 md:col-span-2">
              Bio
              <textarea className="dashboard-input min-h-32" placeholder="Tell developers what you build..." />
            </label>
          </div>
        </section>
      </div>
    </CreatorDashboardShell>
  );
}
