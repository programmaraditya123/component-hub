import type { Metadata } from "next";
import { CreatorDashboardShell } from "@/components/dashboard/creator-dashboard-shell";

export const metadata: Metadata = {
  title: "Creator Settings",
};

export default function SettingsPage() {
  return (
    <CreatorDashboardShell
      title="Settings"
      description="Configure profile visibility, publishing defaults, comments, downloads, notifications, and future billing/API controls."
    >
      <div className="grid gap-6 xl:grid-cols-3">
        {[
          ["Visibility", ["Public profile", "Show follower count", "Show download totals"]],
          ["Publishing", ["Default to draft", "Allow forks", "Allow comments", "Allow downloads"]],
          ["Notifications", ["New comments", "New followers", "Download milestones", "Weekly analytics"]],
        ].map(([title, options]) => (
          <section key={title as string} className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
            <h2 className="text-xl font-semibold">{title}</h2>
            <div className="mt-5 grid gap-4">
              {(options as string[]).map((option) => (
                <label key={option} className="flex items-center justify-between gap-3 text-sm text-white/62">
                  {option}
                  <input type="checkbox" defaultChecked className="size-4 accent-sky-300" />
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>
    </CreatorDashboardShell>
  );
}
