import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/content/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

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
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
