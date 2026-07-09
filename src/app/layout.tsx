import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PROFILE } from "@/data/content";

const title = `${PROFILE.name} — SDET / QA Engineer @ Adobe`;
const description =
  "Software Development Engineer in Test with 3+ years at Adobe. Playwright automation frameworks, API, performance and AI-assisted quality engineering.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "SDET", "QA Engineer", "Playwright", "Test Automation", "Adobe",
    "TypeScript", "API Testing", "Performance Testing", "Ashok K",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
