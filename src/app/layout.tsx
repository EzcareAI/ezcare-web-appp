import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { EntitlementProvider } from "@/contexts/EntitlementContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EZCare AI",
  description: "Member experience shell with auth gating and navigation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <AnalyticsProvider>
          <EntitlementProvider>
            <div className="relative min-h-screen">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-linear-to-b from-white/80 via-white/70 to-transparent blur-3xl" />
              {children}
            </div>
          </EntitlementProvider>
        </AnalyticsProvider>
      </body>
    </html>
  );
}
