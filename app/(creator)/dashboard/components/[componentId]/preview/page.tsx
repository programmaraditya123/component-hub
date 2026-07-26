import type { Metadata } from "next";
import { CreatorDashboardShell } from "@/components/dashboard/creator-dashboard-shell";
import { LiveComponentPreview } from "@/components/dashboard/live-component-preview";

export const metadata: Metadata = {
  title: "Component Preview",
};

type PreviewPageProps = {
  params: Promise<{ componentId: string }>;
};

export default async function ComponentPreviewPage({ params }: PreviewPageProps) {
  const { componentId } = await params;

  return (
    <CreatorDashboardShell
      title="Live Preview"
      eyebrow="Sandbox Preview"
      description="Preview, edit, autosave, publish, unpublish, and delete this component without leaving the creator workspace."
    >
      <LiveComponentPreview componentId={componentId} />
    </CreatorDashboardShell>
  );
}
