import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AuthProvider } from "@/hooks/useAuth";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://componenthub.dev"),
  title: {
    default: "ComponentHub | Production Ready UI Components",
    template: "%s | ComponentHub",
  },
  description:
    "Discover, preview, edit, copy, download, bookmark, and share premium production-ready UI components.",
  keywords: [
    "UI components",
    "React components",
    "Next.js components",
    "Tailwind CSS",
    "component marketplace",
    "frontend design system",
  ],
  openGraph: {
    title: "ComponentHub",
    description: "A premium platform for discovering and shipping production-ready UI components.",
    type: "website",
    url: "https://componenthub.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "ComponentHub",
    description: "Production-ready UI components with live previews and editable code.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#07080d] text-white">
        <AuthProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </AuthProvider>
      </body>
    </html>
  );
}
