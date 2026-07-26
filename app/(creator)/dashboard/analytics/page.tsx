import type { Metadata } from "next";
import { AnalyticsDashboard } from "@/components/dashboard/analytics-dashboard";
import { CreatorDashboardShell } from "@/components/dashboard/creator-dashboard-shell";

export const metadata: Metadata = {
  title: "Creator Analytics",
};

export default function AnalyticsPage() {
  return (
    <CreatorDashboardShell
      title="Analytics"
      description="Understand views, downloads, likes, bookmarks, visitors, traffic sources, countries, devices, browsers, and top component growth."
    >
      <AnalyticsDashboard />
    </CreatorDashboardShell>
  );
}
