import { featuredComponents } from "@/lib/components-data";
import { siteUrl } from "@/lib/seo";

export function GET() {
  const items = featuredComponents
    .map(
      (component) => `<item>
  <title>${escapeXml(component.title)}</title>
  <link>${siteUrl}/component/${component.slug}</link>
  <description>${escapeXml(component.description)}</description>
  <pubDate>${new Date(component.uploadDate).toUTCString()}</pubDate>
  <guid>${siteUrl}/component/${component.slug}</guid>
</item>`,
    )
    .join("");

  return new Response(`<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>ComponentHub Components</title>
  <link>${siteUrl}</link>
  <description>Recently added production-ready UI components.</description>
  ${items}
</channel>
</rss>`, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
    },
  });
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}
