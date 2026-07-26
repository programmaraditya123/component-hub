type PreviewTheme = "Dark" | "Light";

type TransformResult = {
  source: string;
  rootName: string;
  cssImports: string[];
  unsupportedImports: string[];
};

const allowedBareImports = new Set([
  "react",
  "react-dom",
  "react-dom/client",
  "clsx",
  "tailwind-merge",
  "class-variance-authority",
  "lucide-react",
  "framer-motion",
]);

export function buildPreviewDocument(source: string, theme: PreviewTheme, css = "", scss = "") {
  const transformed = transformPreviewSource(source);
  const styles = [css, scss].filter(Boolean).join("\n\n");
  const bootPayload = JSON.stringify({
    source: transformed.source,
    rootName: transformed.rootName,
    styles,
    unsupportedImports: transformed.unsupportedImports,
    cssImports: transformed.cssImports,
  }).replace(/<\/script/gi, "<\\/script");

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        font-family: Inter, ui-sans-serif, system-ui;
        background: ${theme === "Dark" ? "#07080d" : "#f8fafc"};
        color: ${theme === "Dark" ? "white" : "#08111f"};
      }
      #root { min-height: 100vh; display: grid; place-items: center; padding: 24px; }
      #status {
        position: fixed;
        left: 12px;
        bottom: 12px;
        z-index: 20;
        border: 1px solid rgba(255,255,255,.12);
        border-radius: 8px;
        background: rgba(7,8,13,.82);
        color: rgba(255,255,255,.72);
        padding: 8px 10px;
        font: 12px ui-monospace, SFMono-Regular, Consolas, monospace;
        backdrop-filter: blur(16px);
      }
      .preview-error {
        max-width: 860px;
        white-space: pre-wrap;
        color: #fecaca;
        background: rgba(239,68,68,.12);
        border: 1px solid rgba(252,165,165,.25);
        padding: 16px;
        border-radius: 8px;
        line-height: 1.55;
      }
    </style>
  </head>
  <body>
    <div id="root">${buildStaticFallback(source, theme)}</div>
    <div id="status">Compiling preview...</div>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script>
      (function bootPreview() {
        var payload = ${bootPayload};
        var root = document.getElementById("root");
        var status = document.getElementById("status");

        function setStatus(message) {
          status.textContent = message;
        }

        function showError(title, error, suggestion) {
          var details = error && (error.stack || error.message) ? (error.stack || error.message) : String(error || "");
          root.innerHTML =
            '<div class="preview-error"><strong>' +
            title +
            '</strong>\\n\\n' +
            escapeHtml(details) +
            (suggestion ? '\\n\\nSuggested fix: ' + escapeHtml(suggestion) : '') +
            '</div>';
          setStatus("Preview error");
        }

        function escapeHtml(value) {
          return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
        }

        function waitForRuntime(attempts) {
          if (window.React && window.ReactDOM && window.Babel) {
            render();
            return;
          }

          if (attempts <= 0) {
            showError(
              "Preview runtime failed to load.",
              "React or Babel could not be loaded inside the sandbox.",
              "Check your internet connection, then click Refresh."
            );
            return;
          }

          window.setTimeout(function () {
            waitForRuntime(attempts - 1);
          }, 80);
        }

        function render() {
          try {
            if (payload.unsupportedImports.length) {
              throw new Error("Unsupported imports: " + payload.unsupportedImports.join(", "));
            }

            var style = document.createElement("style");
            style.textContent = payload.styles || "";
            document.head.appendChild(style);

            var prelude = [
              "const React = window.React;",
              "const { Fragment, StrictMode, Children, cloneElement, createContext, createElement, forwardRef, isValidElement, lazy, memo, startTransition, Suspense, useCallback, useContext, useDebugValue, useDeferredValue, useEffect, useId, useImperativeHandle, useInsertionEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, useSyncExternalStore, useTransition } = React;",
              "const cn = (...values) => values.flat(Infinity).filter(Boolean).join(' ');",
              "const clsx = cn;",
              "const twMerge = (...values) => cn(...values);",
              "const cva = () => (props) => cn(props && props.className);"
            ].join("\\n");

            var executable = prelude + "\\n" + payload.source + "\\nwindow.__PreviewComponent = typeof " + payload.rootName + " !== 'undefined' ? " + payload.rootName + " : window.__PreviewComponent;";
            var compiled = Babel.transform(executable, {
              filename: "ComponentPreview.tsx",
              presets: [
                ["typescript", { ignoreExtensions: true }],
                ["react", { runtime: "classic" }]
              ],
              plugins: ["syntax-jsx"],
              sourceType: "script"
            }).code;

            window.__PreviewComponent = undefined;
            var script = document.createElement("script");
            script.textContent = compiled;
            document.body.appendChild(script);

            var Component = window.__PreviewComponent;

            if (!Component) {
              throw new Error("No renderable React component was found.");
            }

            var props = {
              children: "Preview Button",
              className: "",
              variant: "primary",
              size: "md",
              onClick: function () {}
            };

            ReactDOM.render(React.createElement(Component, props, props.children), root);
            setStatus("Preview ready");
          } catch (error) {
            showError(
              "Unable to render this component.",
              error,
              "Remove unsupported app-only imports or paste related files/styles into the editor."
            );
          }
        }

        waitForRuntime(60);
      })();
    </script>
  </body>
</html>`;
}

function transformPreviewSource(source: string): TransformResult {
  const cssImports: string[] = [];
  const unsupportedImports: string[] = [];
  let rootName = "";
  let transformed = source.replace(/<\/script/gi, "<\\/script");

  transformed = transformed.replace(/import\s+[^;]*?["']([^"']+\.(?:css|scss|sass))["'];?/g, (_statement, path: string) => {
    cssImports.push(path);
    return "";
  });

  transformed = transformed.replace(/import\s+([^;]+?)\s+from\s+["']([^"']+)["'];?/g, (_statement, _imports: string, path: string) => {
    if (path.startsWith(".") || path.startsWith("@/")) {
      return "";
    }

    if (allowedBareImports.has(path) || path.startsWith("@radix-ui/") || path.startsWith("react-icons/")) {
      return "";
    }

    unsupportedImports.push(path);
    return "";
  });

  transformed = transformed.replace(/import\s+["']([^"']+)["'];?/g, (_statement, path: string) => {
    if (!allowedBareImports.has(path)) {
      unsupportedImports.push(path);
    }
    return "";
  });

  transformed = stripBootstrapping(transformed);

  transformed = transformed.replace(/export\s+default\s+function\s+([A-Z][A-Za-z0-9_]*)/g, (_match, name: string) => {
    rootName ||= name;
    return `function ${name}`;
  });

  transformed = transformed.replace(/export\s+default\s+function\s*\(/g, () => {
    rootName ||= "PreviewComponent";
    return "const PreviewComponent = function(";
  });

  transformed = transformed.replace(/export\s+default\s+memo\s*\(/g, () => {
    rootName ||= "PreviewComponent";
    return "const PreviewComponent = memo(";
  });

  transformed = transformed.replace(/export\s+default\s+forwardRef\s*\(/g, () => {
    rootName ||= "PreviewComponent";
    return "const PreviewComponent = forwardRef(";
  });

  transformed = transformed.replace(/export\s+default\s+([A-Z][A-Za-z0-9_]*)\s*;?/g, (_match, name: string) => {
    rootName ||= name;
    return "";
  });

  transformed = transformed.replace(/export\s+(const|let|var)\s+([A-Z][A-Za-z0-9_]*)(\s*:[^=]+)?\s*=/g, (_match, kind: string, name: string, typePart = "") => {
    rootName ||= name;
    return `${kind} ${name}${typePart} =`;
  });

  transformed = transformed.replace(/export\s+function\s+([A-Z][A-Za-z0-9_]*)/g, (_match, name: string) => {
    rootName ||= name;
    return `function ${name}`;
  });

  transformed = transformed.replace(/export\s+{[^}]+};?/g, "");

  if (!rootName) {
    rootName = detectRootComponent(transformed);
  }

  if (!rootName && looksLikeStandaloneJsx(transformed)) {
    rootName = "PreviewComponent";
    transformed = `function PreviewComponent(){ return (${transformed}); }`;
  }

  if (!rootName) {
    rootName = "PreviewComponent";
    transformed += `\nfunction PreviewComponent(){return <div className="rounded-lg border border-white/10 bg-white/10 p-6 text-white">No component export detected.</div>;}`;
  }

  return {
    source: transformed,
    rootName,
    cssImports,
    unsupportedImports: [...new Set(unsupportedImports)],
  };
}

function stripBootstrapping(source: string) {
  return source
    .replace(/ReactDOM\.createRoot\s*\([^)]*\)\.render\s*\([\s\S]*?\);\s*/g, "")
    .replace(/createRoot\s*\([^)]*\)\.render\s*\([\s\S]*?\);\s*/g, "")
    .replace(/ReactDOM\.render\s*\([\s\S]*?\);\s*/g, "");
}

function detectRootComponent(source: string) {
  const patterns = [
    /const\s+([A-Z][A-Za-z0-9_]*)(?:\s*:[^=]+)?\s*=\s*(?:memo|forwardRef)\s*\(/,
    /const\s+([A-Z][A-Za-z0-9_]*)(?:\s*:[^=]+)?\s*=\s*\(/,
    /const\s+([A-Z][A-Za-z0-9_]*)(?:\s*:[^=]+)?\s*=\s*[^=]*=>/,
    /function\s+([A-Z][A-Za-z0-9_]*)\s*\(/,
    /class\s+([A-Z][A-Za-z0-9_]*)\s+extends\s+React\.Component/,
  ];

  for (const pattern of patterns) {
    const match = source.match(pattern);
    if (match?.[1]) {
      return match[1];
    }
  }

  return "";
}

function looksLikeStandaloneJsx(source: string) {
  return /^\s*</.test(source.trim()) || /^\s*\([\s\n]*</.test(source.trim());
}

function buildStaticFallback(source: string, theme: PreviewTheme) {
  if (/\binput\b/i.test(source)) {
    const inputClass =
      readClassNameNearTag(source, "input") ||
      "w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 placeholder-gray-400 outline-none";

    return `<div class="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <div class="w-full max-w-sm space-y-4">
        <input class="${escapeHtml(inputClass)}" placeholder="Enter your name" />
        <input class="${escapeHtml(inputClass)}" placeholder="Enter your email" type="email" />
        <input class="${escapeHtml(inputClass)}" placeholder="Enter your password" type="password" />
      </div>
    </div>`;
  }

  if (!/\bbutton\b/i.test(source)) {
    return `<div style="border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.08);border-radius:10px;padding:20px;color:${theme === "Dark" ? "white" : "#08111f"}">Compiling preview...</div>`;
  }

  const baseStyles = readStringConst(source, "baseStyles");
  const primaryStyles = readObjectStringValue(source, "variants", "primary");
  const mdStyles = readObjectStringValue(source, "sizes", "md");
  const className = `${baseStyles} ${primaryStyles} ${mdStyles}`.trim() || "inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-base font-medium text-white";

  return `<button class="${escapeHtml(className)}">Preview Button</button>`;
}

function readStringConst(source: string, name: string) {
  const match = source.match(new RegExp(`const\\s+${name}\\s*=\\s*["'\`]([\\s\\S]*?)["'\`]\\s*;`));
  return match?.[1]?.replace(/\s+/g, " ").trim() ?? "";
}

function readObjectStringValue(source: string, objectName: string, key: string) {
  const objectMatch = source.match(new RegExp(`const\\s+${objectName}\\s*=\\s*{([\\s\\S]*?)}\\s*;`));
  const body = objectMatch?.[1] ?? "";
  const valueMatch = body.match(new RegExp(`${key}\\s*:\\s*["'\`]([\\s\\S]*?)["'\`]\\s*,?`));
  return valueMatch?.[1]?.replace(/\s+/g, " ").trim() ?? "";
}

function readClassNameNearTag(source: string, tagName: string) {
  const tagPattern = new RegExp(`<${tagName}[\\s\\S]*?className=["'\`]([\\s\\S]*?)["'\`]`, "i");
  const match = source.match(tagPattern);
  return match?.[1]?.replace(/\s+/g, " ").trim() ?? "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
