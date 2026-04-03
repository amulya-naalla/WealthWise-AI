import type { Metadata } from "next";
import "./globals.css";
import { BeginnerModeProvider } from "@/context/BeginnerModeContext";

export const metadata: Metadata = {
  title: "WealthWise AI — Smart Investing for Every Indian",
  description: "AI-powered personal financial advisor for Indian investors. Get personalized portfolio recommendations across Mutual Funds, Stocks, Gold, FD, and Crypto.",
  openGraph: {
    title: "WealthWise AI",
    description: "Your AI-powered personal financial advisor",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <BeginnerModeProvider>
          {children}
        </BeginnerModeProvider>
      </body>
    </html>
  );
}
