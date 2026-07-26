import type { Metadata } from "next";
import { ComponentManager } from "@/components/dashboard/component-manager";
import { CreatorDashboardShell } from "@/components/dashboard/creator-dashboard-shell";

export const metadata: Metadata = {
  title: "My Components",
};

export default function MyComponentsPage() {
  return (
    <CreatorDashboardShell
      title="My Components"
      description="Search, filter, sort, bulk edit, preview, publish, and delete every component in your creator library."
    >
      <ComponentManager />
    </CreatorDashboardShell>
  );
}
