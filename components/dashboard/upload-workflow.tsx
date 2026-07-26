"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  codeTabs,
  frameworks,
  languages,
  stylingOptions,
  uploadCategories,
} from "@/lib/dashboard-data";
import { buildPreviewDocument } from "@/lib/live-preview";
import { normalizeSlug } from "@/lib/security";
import { ComponentClientService, type ComponentPayload } from "@/services/component-client.service";

export function UploadWorkflow() {
  const router = useRouter();
  const [componentId, setComponentId] = useState<string | null>(null);
  const [name, setName] = useState("Aurora Command Card");
  const [description, setDescription] = useState("Glass command surface with keyboard-first actions.");
  const [longDescription, setLongDescription] = useState("A production-ready command card for dashboards, AI copilots, and admin tools with responsive states, polished glass surfaces, and accessible keyboard interaction.");
  const [category, setCategory] = useState(uploadCategories[0]);
  const [subcategory, setSubcategory] = useState("Command Palette");
  const [tags, setTags] = useState("command, glass, dashboard, keyboard");
  const [framework, setFramework] = useState("React");
  const [language, setLanguage] = useState("TypeScript");
  const [styling, setStyling] = useState("Tailwind CSS");
  const [activeCodeTab, setActiveCodeTab] = useState(codeTabs[0]);
  const [code, setCode] = useState(`export function AuroraCommandCard() {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.08] p-5">
      <p className="text-sm text-sky-200">Command ready</p>
      <h2 className="mt-2 text-2xl font-semibold">Aurora workflow</h2>
    </section>
  );
}`);
  const [savedPreviewCode, setSavedPreviewCode] = useState(code);
  const [previewMode, setPreviewMode] = useState("Desktop");
  const [theme, setTheme] = useState("Dark");
  const [saveState, setSaveState] = useState<"idle" | "dirty" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("Unsaved changes");
  const slug = useMemo(() => normalizeSlug(name), [name]);
  const previewSource = useMemo(
    () => buildPreviewDocument(savedPreviewCode, theme as "Dark" | "Light", styling === "CSS" ? code : ""),
    [code, savedPreviewCode, styling, theme],
  );
  const visibleCodeTabs = useMemo(() => {
    const tabs = ["README.md", "Package.json"];

    if (framework === "Next.js") {
      tabs.unshift("Next.tsx");
    } else if (framework === "React") {
      tabs.unshift("React.tsx");
    } else {
      tabs.unshift(`${framework}.tsx`);
    }

    tabs.splice(1, 0, language === "TypeScript" ? "TypeScript.tsx" : "JavaScript.jsx");

    if (styling === "Tailwind CSS") tabs.splice(2, 0, "Tailwind");
    if (styling === "CSS") tabs.splice(2, 0, "CSS");
    if (styling === "SCSS") tabs.splice(2, 0, "SCSS");

    return [...new Set(tabs)];
  }, [framework, language, styling]);

  const selectedCodeTab = visibleCodeTabs.includes(activeCodeTab) ? activeCodeTab : visibleCodeTabs[0];

  function markDirty() {
    setSaveState("dirty");
    setMessage("Unsaved changes");
  }

  useEffect(() => {
    if (!componentId) {
      return;
    }

    const interval = window.setInterval(() => {
      void saveComponent("draft", false);
    }, 30_000);

    return () => window.clearInterval(interval);
    // saveComponent is intentionally called from interval with latest render state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [componentId, name, description, longDescription, category, subcategory, tags, framework, language, styling, code]);

  function buildPayload(published: boolean): ComponentPayload {
    const baseCode = code;

    return {
      title: name,
      description: longDescription || description,
      category,
      subcategory,
      framework,
      styling,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      dependencies: [],
      reactCode: framework === "React" ? baseCode : "",
      nextCode: framework === "Next.js" ? baseCode : "",
      typescriptCode: language === "TypeScript" ? baseCode : "",
      javascriptCode: language === "JavaScript" ? baseCode : "",
      tailwindCode: styling === "Tailwind CSS" ? baseCode : "",
      cssCode: styling === "CSS" ? baseCode : "",
      scssCode: styling === "SCSS" ? baseCode : "",
      readme: `# ${name}\n\n${longDescription || description}`,
      packageJson: JSON.stringify({ dependencies: {} }, null, 2),
      published,
      draft: !published,
    };
  }

  async function saveComponent(mode: "draft" | "preview" | "publish", navigate = true) {
    const published = mode === "publish";

    setSavedPreviewCode(code);
    setSaveState("saving");
    setMessage(navigate ? "Saving..." : "Preview updated. Saving...");

    try {
      const payload = buildPayload(published);
      const result = componentId
        ? await ComponentClientService.updateComponent(componentId, payload)
        : await ComponentClientService.createComponent(payload);
      const id = result.component._id;

      setComponentId(id);
      setSavedPreviewCode(code);

      if (published) {
        await ComponentClientService.publishComponent(id, true);
      }

      setSaveState("saved");
      setMessage(published ? "Published" : "Saved");

      if (navigate) {
        router.push(`/dashboard/components/${id}/preview`);
      }
    } catch (error) {
      setSaveState("error");
      setMessage(error instanceof Error ? error.message : "Unable to save component.");
    }
  }

  return (
    <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_420px]">
      <div className="grid gap-6">
        <FormSection title="Basic Information" description="Name, categorize, describe, and prepare the component for discovery.">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Component Name">
              <input value={name} onChange={(event) => { setName(event.target.value); markDirty(); }} className="dashboard-input" />
            </Field>
            <Field label="Unique Name">
              <input value={slug} readOnly className="dashboard-input text-white/48" />
            </Field>
            <Field label="Slug">
              <input value={slug} readOnly className="dashboard-input text-white/48" />
            </Field>
            <Field label="Short Description">
              <input value={description} onChange={(event) => { setDescription(event.target.value); markDirty(); }} className="dashboard-input" />
            </Field>
            <Field label="Category">
              <select value={category} onChange={(event) => { setCategory(event.target.value); markDirty(); }} className="dashboard-input">
                {uploadCategories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </Field>
            <Field label="Subcategory">
              <input value={subcategory} onChange={(event) => { setSubcategory(event.target.value); markDirty(); }} className="dashboard-input" />
            </Field>
            <Field label="Tags">
              <input value={tags} onChange={(event) => { setTags(event.target.value); markDirty(); }} className="dashboard-input" />
            </Field>
            <Field label="Difficulty">
              <select className="dashboard-input">
                {["Beginner", "Intermediate", "Advanced"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Version">
              <input defaultValue="1.0.0" className="dashboard-input" />
            </Field>
            <Field label="License">
              <input defaultValue="MIT" className="dashboard-input" />
            </Field>
          </div>
          <Field label="Long Description">
            <textarea value={longDescription} onChange={(event) => { setLongDescription(event.target.value); markDirty(); }} className="dashboard-input min-h-28" />
          </Field>
        </FormSection>

        <FormSection title="Framework Information" description="Tell developers exactly where this component fits.">
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Framework">
              <select value={framework} onChange={(event) => { setFramework(event.target.value); markDirty(); }} className="dashboard-input">{frameworks.map((item) => <option key={item}>{item}</option>)}</select>
            </Field>
            <Field label="Language">
              <select value={language} onChange={(event) => { setLanguage(event.target.value); markDirty(); }} className="dashboard-input">{languages.map((item) => <option key={item}>{item}</option>)}</select>
            </Field>
            <Field label="Styling">
              <select value={styling} onChange={(event) => { setStyling(event.target.value); markDirty(); }} className="dashboard-input">{stylingOptions.map((item) => <option key={item}>{item}</option>)}</select>
            </Field>
          </div>
          <div className="flex flex-wrap gap-2">
            {[framework, language, styling].map((item) => (
              <span key={item} className="rounded-md border border-sky-300/20 bg-sky-300/10 px-3 py-2 text-sm text-sky-100">
                {item}
              </span>
            ))}
          </div>
        </FormSection>

        <FormSection title="Code" description="Add only the source files needed for the selected framework setup.">
          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#10131d]">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 p-2">
              {visibleCodeTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCodeTab(tab)}
                  className={`rounded-md px-3 py-2 text-xs transition ${selectedCodeTab === tab ? "bg-white text-black" : "text-white/55 hover:bg-white/[0.07] hover:text-white"}`}
                >
                  {tab}
                </button>
              ))}
              <div className="ml-auto flex gap-2">
                {["Copy", "Format"].map((action) => (
                  <button key={action} type="button" className="rounded-md border border-white/10 px-3 py-2 text-xs text-white/58 hover:text-white">
                    {action}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              aria-label={`${selectedCodeTab} source code`}
              className="h-96 w-full resize-y bg-transparent p-5 font-mono text-sm leading-6 text-sky-50 outline-none"
              value={code}
              onChange={(event) => { setCode(event.target.value); markDirty(); }}
            />
          </div>
        </FormSection>
      </div>

      <aside className="sticky top-36 h-fit rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/20">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Live Preview</h2>
          <button type="button" onClick={() => setSavedPreviewCode(code)} className="rounded-md border border-white/10 px-3 py-2 text-xs text-white/62 hover:text-white">
            Refresh
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Desktop", "Tablet", "Mobile"].map((mode) => (
            <button key={mode} type="button" onClick={() => setPreviewMode(mode)} className={`rounded-md px-3 py-2 text-xs ${previewMode === mode ? "bg-white text-black" : "border border-white/10 text-white/58"}`}>
              {mode}
            </button>
          ))}
          {["Dark", "Light"].map((item) => (
            <button key={item} type="button" onClick={() => setTheme(item)} className={`rounded-md px-3 py-2 text-xs ${theme === item ? "bg-sky-300 text-black" : "border border-white/10 text-white/58"}`}>
              {item}
            </button>
          ))}
        </div>
        <div className="mt-5 rounded-lg border border-white/10 bg-[#10131d] p-4">
          <div className={`${previewMode === "Mobile" ? "mx-auto max-w-[220px]" : previewMode === "Tablet" ? "mx-auto max-w-sm" : ""}`}>
            <iframe
              key={`${theme}-${savedPreviewCode}`}
              title="Saved component preview"
              sandbox="allow-scripts"
              srcDoc={previewSource}
              className="h-80 w-full rounded-lg border border-white/12 bg-white"
            />
          </div>
          <p className="mt-3 text-xs leading-5 text-white/42">
            This preview updates in place when you click Save.
          </p>
        </div>
        <div className="mt-5 rounded-lg border border-white/10 bg-[#10131d] p-4">
          <h3 className="font-semibold">Selected Stack</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {[framework, language, styling].map((item) => (
              <span key={item} className="rounded-md border border-white/10 bg-white/[0.055] px-3 py-2 text-xs text-white/68">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-5 rounded-lg border border-white/10 bg-[#10131d] p-4">
          <h3 className="font-semibold">Dependencies</h3>
          <p className="mt-2 text-sm text-white/48">Based on the selected framework information.</p>
          <code className="mt-4 block rounded-md bg-black/35 p-3 text-xs text-sky-100">
            npm install {framework === "Next.js" ? "next react react-dom" : framework.toLowerCase()} {styling === "Tailwind CSS" ? "tailwindcss" : ""}
          </code>
        </div>
        <div className="mt-5 grid gap-2">
          <div className={`rounded-md border px-3 py-2 text-sm ${saveState === "error" ? "border-red-300/20 bg-red-500/10 text-red-100" : "border-white/10 bg-white/[0.035] text-white/58"}`}>
            {message}
          </div>
          <button type="button" onClick={() => void saveComponent("draft", false)} disabled={saveState === "saving"} className="h-11 rounded-md border border-white/10 text-sm font-semibold text-white/68 transition hover:bg-white/[0.07] hover:text-white disabled:cursor-wait disabled:opacity-60">
            Save
          </button>
          <button type="button" onClick={() => void saveComponent("preview")} disabled={saveState === "saving"} className="h-11 rounded-md border border-white/10 text-sm font-semibold text-white/68 transition hover:bg-white/[0.07] hover:text-white disabled:cursor-wait disabled:opacity-60">
            Preview
          </button>
          <button type="button" onClick={() => void saveComponent("publish")} disabled={saveState === "saving"} className="h-11 rounded-md bg-white text-sm font-semibold text-black transition hover:bg-sky-100 disabled:cursor-wait disabled:opacity-60">
            Publish
          </button>
        </div>
      </aside>
    </div>
  );
}

function FormSection({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/15">
      <div className="mb-5">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-white/50">{description}</p>
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-white/62">
      {label}
      {children}
    </label>
  );
}
