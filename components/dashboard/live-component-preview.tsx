"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { buildPreviewDocument } from "@/lib/live-preview";
import { ComponentClientService, type ComponentPayload } from "@/services/component-client.service";

type PreviewComponent = ComponentPayload & {
  _id: string;
  slug: string;
  uniqueName: string;
  published?: boolean;
  draft?: boolean;
  updatedAt?: string;
};

export function LiveComponentPreview({ componentId }: { componentId: string }) {
  const router = useRouter();
  const [component, setComponent] = useState<PreviewComponent | null>(null);
  const [code, setCode] = useState("");
  const [viewport, setViewport] = useState<"Desktop" | "Tablet" | "Mobile">("Desktop");
  const [theme, setTheme] = useState<"Dark" | "Light">("Dark");
  const [zoom, setZoom] = useState(100);
  const [status, setStatus] = useState("Loading component...");
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    async function loadComponent() {
      try {
        const result = await ComponentClientService.getComponent(componentId);
        setComponent(result.component);
        setCode(
          result.component.reactCode ||
            result.component.nextCode ||
            result.component.typescriptCode ||
            result.component.javascriptCode ||
            "",
        );
        setStatus("Preview ready");
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Unable to load preview.");
      }
    }

    void loadComponent();
  }, [componentId]);

  useEffect(() => {
    if (!component) {
      return;
    }

    const interval = window.setInterval(() => {
      void saveCode(false);
    }, 30_000);

    return () => window.clearInterval(interval);
    // saveCode is invoked on an interval with latest editor state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [component, code]);

  const frameSource = useMemo(() => buildPreviewDocument(code, theme, component?.cssCode), [code, component?.cssCode, theme]);
  const previewWidth = viewport === "Mobile" ? "max-w-[390px]" : viewport === "Tablet" ? "max-w-3xl" : "max-w-full";

  async function saveCode(showStatus = true) {
    if (!component) return;

    if (showStatus) setStatus("Saving...");

    try {
      const result = await ComponentClientService.updateComponent(component._id, {
        reactCode: component.framework === "React" ? code : component.reactCode,
        nextCode: component.framework === "Next.js" ? code : component.nextCode,
        typescriptCode: component.framework !== "Next.js" && component.framework !== "React" ? code : component.typescriptCode,
      });
      setComponent({ ...component, _id: result.component._id, slug: result.component.slug });
      setStatus("Saved");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to save changes.");
    }
  }

  async function publish(published: boolean) {
    if (!component) return;
    setStatus(published ? "Publishing..." : "Unpublishing...");

    try {
      await ComponentClientService.publishComponent(component._id, published);
      setComponent({ ...component, published, draft: !published });
      setStatus(published ? "Published" : "Moved to draft");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to update publish state.");
    }
  }

  async function deleteComponent() {
    if (!component) return;

    const confirmed = window.confirm("Delete this component? This action cannot be undone.");
    if (!confirmed) return;

    await ComponentClientService.deleteComponent(component._id);
    router.push("/dashboard/components");
  }

  return (
    <div className="grid gap-6">
      <section className={`grid gap-6 ${isFullscreen ? "fixed inset-0 z-[100] overflow-auto bg-[#07080d] p-5" : "xl:grid-cols-[minmax(0,1fr)_360px]"}`}>
        <article className="rounded-lg border border-white/10 bg-white/[0.055] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex flex-wrap gap-2">
              {(["Desktop", "Tablet", "Mobile"] as const).map((mode) => (
                <button key={mode} type="button" onClick={() => setViewport(mode)} className={`rounded-md px-3 py-2 text-xs ${viewport === mode ? "bg-white text-black" : "border border-white/10 text-white/58"}`}>
                  {mode}
                </button>
              ))}
              {(["Dark", "Light"] as const).map((mode) => (
                <button key={mode} type="button" onClick={() => setTheme(mode)} className={`rounded-md px-3 py-2 text-xs ${theme === mode ? "bg-sky-300 text-black" : "border border-white/10 text-white/58"}`}>
                  {mode}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input aria-label="Preview zoom" type="range" min="70" max="130" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} />
              <button type="button" onClick={() => setIsFullscreen(!isFullscreen)} className="rounded-md border border-white/10 px-3 py-2 text-xs text-white/62 hover:text-white">
                {isFullscreen ? "Exit" : "Fullscreen"}
              </button>
            </div>
          </div>
          <div className="mt-4 min-h-[520px] overflow-auto rounded-lg border border-white/10 bg-[#10131d] p-4">
            <div className={`mx-auto h-[500px] ${previewWidth}`} style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}>
              <iframe
                key={`${theme}-${code}`}
                title="Live component preview"
                sandbox="allow-scripts"
                srcDoc={frameSource}
                className="h-full w-full rounded-lg border border-white/10 bg-white"
              />
            </div>
          </div>
        </article>

        {!isFullscreen ? (
          <aside className="rounded-lg border border-white/10 bg-white/[0.055] p-5">
            <h2 className="text-xl font-semibold">{component?.title ?? "Component"}</h2>
            <p className="mt-2 text-sm leading-6 text-white/52">{component?.description ?? status}</p>
            <div className="mt-5 grid gap-3 text-sm text-white/58">
              <Info label="Slug" value={component?.slug ?? "-"} />
              <Info label="Framework" value={component?.framework ?? "-"} />
              <Info label="Styling" value={component?.styling ?? "-"} />
              <Info label="Status" value={component?.published ? "Published" : "Draft"} />
              <Info label="Save State" value={status} />
            </div>
            <div className="mt-5 grid gap-2">
              <button type="button" onClick={() => void saveCode()} className="h-11 rounded-md border border-white/10 text-sm font-semibold text-white/68 hover:bg-white/[0.07] hover:text-white">
                Save Changes
              </button>
              <button type="button" onClick={() => void publish(!component?.published)} className="h-11 rounded-md bg-white text-sm font-semibold text-black hover:bg-sky-100">
                {component?.published ? "Unpublish" : "Publish"}
              </button>
              <button type="button" onClick={() => void deleteComponent()} className="h-11 rounded-md border border-red-300/20 text-sm font-semibold text-red-100 hover:bg-red-500/10">
                Delete
              </button>
            </div>
          </aside>
        ) : null}
      </section>

      <section className="sticky bottom-0 z-30 overflow-hidden rounded-t-lg border border-white/10 bg-[#10131d]/95 shadow-2xl shadow-black/35 backdrop-blur-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <h2 className="text-sm font-semibold">Code Editor</h2>
          <span className="text-xs text-white/42">Autosaves every 30 seconds</span>
        </div>
        <textarea
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setStatus("Unsaved changes");
          }}
          className="h-64 w-full resize-y bg-transparent p-5 font-mono text-sm leading-6 text-sky-50 outline-none"
          aria-label="Live preview code editor"
        />
      </section>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 rounded-md border border-white/10 bg-white/[0.035] px-3 py-2">
      <span>{label}</span>
      <span className="text-white/82">{value}</span>
    </div>
  );
}
