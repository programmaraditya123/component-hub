import { notFound } from "next/navigation";
import { getComponentBySlug } from "@/lib/components-data";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const component = getComponentBySlug(slug);

  if (!component) {
    notFound();
  }

  const markdown = `# ${component.title}

${component.description}

## Summary
- Category: ${component.category}
- Framework: ${component.framework}
- Author: ${component.author}
- License: ${component.license}
- Version: ${component.version}
- Accessibility score: ${component.accessibilityScore}
- Performance score: ${component.performanceScore}

## When To Use
${component.useCases.map((useCase) => `- ${useCase}`).join("\n")}

## Features
${component.features.map((feature) => `- ${feature}`).join("\n")}

## Dependencies
${component.dependencies.map((dependency) => `- ${dependency}`).join("\n")}

## Customization
${component.customization}

## Browser Support
${component.browserSupport}
`;

  return new Response(markdown, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}
