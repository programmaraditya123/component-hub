import type { Metadata } from "next";
import { CreatorDashboardShell } from "@/components/dashboard/creator-dashboard-shell";
import { UploadWorkflow } from "@/components/dashboard/upload-workflow";

export const metadata: Metadata = {
  title: "Upload Component",
  description: "Create, preview, document, optimize, and publish a production-ready UI component.",
};

export default function UploadPage() {
  return (
    <CreatorDashboardShell
      title="Upload Component"
      eyebrow="Professional CMS"
      description="A complete publishing workflow for code, live previews, metadata, SEO, AEO, GEO, accessibility, performance, and permissions."
    >
      <UploadWorkflow />
    </CreatorDashboardShell>
  );
}
