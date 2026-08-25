import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const _geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Kerollis Emad | Frontend Developer",
  description:
    "Kerollis Emad is a Frontend Developer specializing in React, Next.js, TypeScript, and modern web development.",

  keywords: [
    "Kerollis Emad",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Web Developer",
    "Frontend Portfolio",
  ],

  authors: [
    {
      name: "Kerollis Emad",
    },
  ],

  creator: "Kerollis Emad",

  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon-light-32x32.png",
        type: "image/svg+xml",
      },
    ],

    apple: "/apple-icon.png",
  },

  openGraph: {
    title: "Kerollis Emad | Frontend Developer",
    description:
      "Frontend Developer specializing in React, Next.js, TypeScript, and modern web development.",
    type: "website",
    locale: "en_US",
    siteName: "Kerollis Emad Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kerollis Emad | Frontend Developer",
    description:
      "Frontend Developer specializing in React, Next.js, TypeScript, and modern web development.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${_geist.variable} ${_geistMono.variable} font-sans antialiased`}
      >
        {children}

        <Analytics />
      </body>
    </html>
  );
}
