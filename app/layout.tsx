import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { AppProviders } from "@/src/components/providers/AppProviders";
import { AppLayoutWrapper } from "@/src/components/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bitwig Quest - Master Music Production",
  description:
    "An interactive learning platform for mastering Bitwig Studio and music production",
  generator: "Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900`}
      >
        <AppProviders>
          <AppLayoutWrapper>{children}</AppLayoutWrapper>
        </AppProviders>
        <Analytics />
      </body>
    </html>
  );
}
