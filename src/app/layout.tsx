import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Resonare - Speak Your App Into Existence",
  description: "Transform your voice into a working mobile app. No coding required. Just describe what you want, answer 6 simple questions, and watch your app come to life.",
  keywords: ["app builder", "no-code", "voice to app", "mobile app", "AI app generator"],
  openGraph: {
    title: "Resonare - Speak Your App Into Existence",
    description: "Transform your voice into a working mobile app. No coding required.",
    type: "website",
    url: "https://resonare.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resonare - Speak Your App Into Existence",
    description: "Transform your voice into a working mobile app. No coding required.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-[#ededed]`}
      >
        {children}
      </body>
    </html>
  );
}
