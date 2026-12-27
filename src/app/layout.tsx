import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EventBanner } from "@/components/EventBanner";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://csc-isp-mbanza.netlify.app"),
  title: {
    default: `${site.name} — ${site.fullName} | ${site.school}`,
    template: `%s | ${site.name} — ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    "CSC",
    "Computer Science Club",
    "Club des Sciences Informatiques",
    "ISP Mbanza Ngungu",
    "Mbanza Ngungu",
    "club informatique",
    "réseaux",
    "cybersécurité",
    "maintenance PC",
    "développement",
    "bureautique",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: `${site.name} — ${site.fullName}`,
    description: site.baseline,
    images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "CSC — Computer Science Club" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.fullName}`,
    description: site.baseline,
    images: ["/brand/og.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className="font-sans antialiased"
    >
      <body className="flex min-h-full flex-col bg-gray-950 text-gray-100">
        <SiteHeader />
        <EventBanner />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
