import type { HubComponent } from "@/types/component";

export const categories = [
  "Buttons",
  "Inputs",
  "Navbar",
  "Cards",
  "Pricing",
  "Hero",
  "Dashboard",
  "Forms",
  "Authentication",
  "Modals",
  "Tabs",
  "Data Grid",
  "Chat UI",
  "AI Components",
  "3D Components",
  "Background Effects",
  "Text Effects",
  "Loading Animations",
];

export const featuredComponents: HubComponent[] = [
  {
    slug: "aurora-command-card",
    title: "Aurora Command Card",
    description:
      "A responsive glass command surface with keyboard-first actions, ambient glow, and production-ready states.",
    author: "Mira Chen",
    authorHandle: "miracreates",
    uploadDate: "2026-07-16",
    category: "Cards",
    framework: "Next.js",
    tags: ["command", "glass", "keyboard", "dashboard"],
    difficulty: "Intermediate",
    license: "MIT",
    version: "1.4.0",
    views: 128400,
    downloads: 31400,
    likes: 9820,
    dislikes: 42,
    bookmarks: 7440,
    accessibilityScore: 98,
    performanceScore: 96,
    dependencies: ["react", "next", "tailwindcss"],
    features: [
      "Accessible roving focus pattern",
      "Dark and light theme aware",
      "Responsive preview container",
      "Copy-ready TypeScript source",
    ],
    useCases: ["SaaS dashboards", "AI copilots", "Admin command centers"],
    browserSupport: "Modern evergreen browsers with graceful reduced-motion support.",
    customization:
      "Tune radius, glass opacity, accent colors, and action density with CSS variables.",
    code: [
      {
        label: "React",
        language: "tsx",
        source: `export function AuroraCommandCard() {
  const actions = ["Generate UI", "Fork component", "Open analytics"];

  return (
    <section className="rounded-lg border border-white/10 bg-white/8 p-5 shadow-2xl backdrop-blur">
      <p className="text-sm text-sky-200">Command ready</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">Aurora workflow</h2>
      <div className="mt-5 grid gap-2">
        {actions.map((action) => (
          <button key={action} className="rounded-md bg-white/10 px-4 py-3 text-left text-white">
            {action}
          </button>
        ))}
      </div>
    </section>
  );
}`,
      },
      {
        label: "CSS",
        language: "css",
        source: `.aurora-card {
  background: color-mix(in srgb, white 8%, transparent);
  border: 1px solid color-mix(in srgb, white 12%, transparent);
  box-shadow: 0 24px 80px rgb(56 189 248 / 0.18);
  backdrop-filter: blur(24px);
}`,
      },
      {
        label: "README",
        language: "md",
        source:
          "Install Tailwind CSS, paste the component, and map actions to your command bus or router.",
      },
    ],
  },
  {
    slug: "kinetic-pricing-grid",
    title: "Kinetic Pricing Grid",
    description:
      "Conversion-focused pricing cards with usage meters, plan comparisons, and subtle motion cues.",
    author: "Nolan Reyes",
    authorHandle: "nolanui",
    uploadDate: "2026-07-18",
    category: "Dashboard",
    framework: "React",
    tags: ["pricing", "saas", "billing", "comparison"],
    difficulty: "Beginner",
    license: "MIT",
    version: "2.1.0",
    views: 88400,
    downloads: 21900,
    likes: 6900,
    dislikes: 31,
    bookmarks: 5040,
    accessibilityScore: 97,
    performanceScore: 99,
    dependencies: ["react", "tailwindcss"],
    features: ["Semantic lists", "Responsive columns", "Plan highlight state"],
    useCases: ["Pricing pages", "Account upgrades", "Billing portals"],
    browserSupport: "Chrome, Safari, Firefox, and Edge current versions.",
    customization: "Adjust tiers, metered labels, plan badges, and CTA hierarchy.",
    code: [
      {
        label: "React",
        language: "tsx",
        source:
          "export function KineticPricingGrid() { return <div>Production pricing grid</div>; }",
      },
    ],
  },
  {
    slug: "orbital-login-shell",
    title: "Orbital Login Shell",
    description:
      "A secure authentication layout with social login slots, trust cues, and resilient form states.",
    author: "Asha Kapoor",
    authorHandle: "ashak",
    uploadDate: "2026-07-21",
    category: "Forms",
    framework: "Next.js",
    tags: ["auth", "forms", "security", "responsive"],
    difficulty: "Intermediate",
    license: "MIT",
    version: "1.2.2",
    views: 73200,
    downloads: 18800,
    likes: 5800,
    dislikes: 25,
    bookmarks: 4670,
    accessibilityScore: 99,
    performanceScore: 95,
    dependencies: ["react", "next", "tailwindcss"],
    features: ["Labelled inputs", "Error regions", "Password manager friendly"],
    useCases: ["Login", "Signup", "Enterprise SSO"],
    browserSupport: "Modern browsers, including mobile Safari and Chrome.",
    customization: "Swap identity providers, copy, security notes, and visual density.",
    code: [
      {
        label: "React",
        language: "tsx",
        source:
          "export function OrbitalLoginShell() { return <form aria-label=\"Sign in\">...</form>; }",
      },
    ],
  },
];

export function getComponentBySlug(slug: string) {
  return featuredComponents.find((component) => component.slug === slug);
}

export function searchComponents(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return featuredComponents;
  }

  return featuredComponents.filter((component) => {
    const searchable = [
      component.title,
      component.description,
      component.author,
      component.category,
      component.framework,
      ...component.tags,
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(normalized);
  });
}
