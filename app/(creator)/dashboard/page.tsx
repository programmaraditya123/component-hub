import type { Metadata } from "next";
import { CreatorDashboardShell } from "@/components/dashboard/creator-dashboard-shell";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";

export const metadata: Metadata = {
  title: "Creator Dashboard",
  description: "Manage uploaded UI components, drafts, analytics, comments, and creator profile.",
};

export default function DashboardPage() {
  return (
    <CreatorDashboardShell
      title="Dashboard"
      description="Track your component library, continue drafts, monitor growth, and respond to the activity that needs attention."
      actions={<a href="/upload" className="rounded-lg bg-white px-4 py-3 text-sm font-bold text-black transition hover:bg-sky-100">Quick Upload</a>}
    >
      <DashboardOverview />
    </CreatorDashboardShell>
  );
}
