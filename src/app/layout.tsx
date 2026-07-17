import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberGuard Academy — Hands-On Cybersecurity Learning",
  description:
    "Learn cybersecurity with 80% hands-on labs and projects. Build real skills through guided exercises, CTF challenges, and practical security tools.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-dark-950 text-dark-200 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
