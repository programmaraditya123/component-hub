import type { HubComponent } from "@/types/component";

export const siteUrl = "https://componenthub.dev";

export function componentJsonLd(component: HubComponent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: component.title,
        description: component.description,
        codeRepository: `${siteUrl}/component/${component.slug}`,
        programmingLanguage: component.framework,
        license: component.license,
        version: component.version,
        author: {
          "@type": "Person",
          name: component.author,
          alternateName: component.authorHandle,
        },
        keywords: component.tags.join(", "),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `What is ${component.title}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: component.description,
            },
          },
          {
            "@type": "Question",
            name: "When should you use it?",
            acceptedAnswer: {
              "@type": "Answer",
              text: component.useCases.join(", "),
            },
          },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Components",
            item: `${siteUrl}/components`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: component.title,
            item: `${siteUrl}/component/${component.slug}`,
          },
        ],
      },
    ],
  };
}
