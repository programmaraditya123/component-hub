"use client";

import { useMemo, useState } from "react";
import { CopyIcon } from "@/components/ui/icons";
import type { CodeVariant } from "@/types/component";

export function CodePanel({ code }: { code: CodeVariant[] }) {
  const [activeLabel, setActiveLabel] = useState(code[0]?.label);
  const [copied, setCopied] = useState(false);
  const active = useMemo(
    () => code.find((variant) => variant.label === activeLabel) ?? code[0],
    [activeLabel, code],
  );

  async function copyCode() {
    if (!active) return;
    await navigator.clipboard.writeText(active.source);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  if (!active) return null;

  return (
    <section className="sticky bottom-0 z-30 border-t border-white/10 bg-[#080910]/92 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1 overflow-x-auto rounded-md border border-white/10 bg-white/[0.04] p-1">
            {code.map((variant) => (
              <button
                key={variant.label}
                onClick={() => setActiveLabel(variant.label)}
                className={`rounded px-3 py-2 text-sm transition ${
                  active.label === variant.label ? "bg-white text-black" : "text-white/62 hover:text-white"
                }`}
              >
                {variant.label}
              </button>
            ))}
          </div>
          <button
            onClick={copyCode}
            className="inline-flex items-center gap-2 rounded-md bg-sky-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
          >
            <CopyIcon className="size-4" />
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="mt-4 max-h-80 overflow-auto rounded-lg border border-white/10 bg-black/55 p-4 text-sm leading-6 text-sky-50">
          <code>{active.source}</code>
        </pre>
      </div>
    </section>
  );
}
