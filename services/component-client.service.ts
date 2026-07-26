"use client";

export type ComponentPayload = {
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  framework: string;
  styling?: string;
  tags: string[];
  dependencies?: string[];
  reactCode?: string;
  nextCode?: string;
  typescriptCode?: string;
  javascriptCode?: string;
  tailwindCode?: string;
  cssCode?: string;
  scssCode?: string;
  htmlCode?: string;
  jsonConfig?: string;
  packageJson?: string;
  readme?: string;
  published?: boolean;
  draft?: boolean;
};

type ApiPayload<T> = {
  success: boolean;
  message: string;
  data?: T;
};

async function requestJson<T>(url: string, init?: RequestInit) {
  const response = await fetch(url, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...init?.headers,
    },
  });
  const payload = (await response.json()) as ApiPayload<T>;

  if (!response.ok || !payload.success) {
    throw new Error(payload.message || "Component request failed.");
  }

  return payload.data as T;
}

export class ComponentClientService {
  static createComponent(input: ComponentPayload) {
    return requestJson<{ component: { _id: string; slug: string } }>("/api/components/create", {
      method: "POST",
      body: JSON.stringify(input),
    });
  }

  static updateComponent(id: string, input: Partial<ComponentPayload>) {
    return requestJson<{ component: { _id: string; slug: string } }>(`/api/components/${id}`, {
      method: "PUT",
      body: JSON.stringify(input),
    });
  }

  static deleteComponent(id: string) {
    return requestJson<{ deleted: boolean }>(`/api/components/${id}`, {
      method: "DELETE",
    });
  }

  static getComponent(id: string) {
    return requestJson<{ component: ComponentPayload & { _id: string; slug: string; uniqueName: string } }>(
      `/api/components/${id}`,
    );
  }

  static publishComponent(id: string, published = true) {
    return requestJson<{ component: { _id: string; published: boolean; draft: boolean } }>("/api/components/publish", {
      method: "POST",
      body: JSON.stringify({ id, published }),
    });
  }

  static previewComponent(input: Partial<ComponentPayload>) {
    return requestJson<{ preview: Partial<ComponentPayload> }>("/api/components/preview", {
      method: "POST",
      body: JSON.stringify(input),
    });
  }
}
