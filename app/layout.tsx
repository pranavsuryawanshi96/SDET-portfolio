import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranav Suryawanshi — QA Automation Engineer (SDET)",
  description:
    "SDET building UI and API automation frameworks with Playwright, Cypress and Selenium in GitHub Actions CI/CD.",
  openGraph: {
    title: "Pranav Suryawanshi — QA Automation Engineer (SDET)",
    description: "Engineering Quality. Automating Confidence.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F0A14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
