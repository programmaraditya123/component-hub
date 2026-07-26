export type ComponentFramework =
  | "React"
  | "Next.js"
  | "Tailwind"
  | "Pure CSS"
  | "Three.js";

export type ComponentCategory =
  | "Buttons"
  | "Cards"
  | "Hero"
  | "Dashboard"
  | "3D Components"
  | "Background Effects"
  | "Forms"
  | "AI Components";

export type CodeVariant = {
  label: "React" | "Next.js" | "TypeScript" | "Tailwind" | "CSS" | "README";
  language: string;
  source: string;
};

export type HubComponent = {
  slug: string;
  title: string;
  description: string;
  author: string;
  authorHandle: string;
  uploadDate: string;
  category: ComponentCategory;
  framework: ComponentFramework;
  tags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  license: string;
  version: string;
  views: number;
  downloads: number;
  likes: number;
  dislikes: number;
  bookmarks: number;
  accessibilityScore: number;
  performanceScore: number;
  dependencies: string[];
  features: string[];
  useCases: string[];
  browserSupport: string;
  customization: string;
  code: CodeVariant[];
};
