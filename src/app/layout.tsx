import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kenaura — Kenya, made personal",
  description:
    "Discover Kenya through thoughtfully planned journeys, local experiences and a personal AI travel concierge.",
  openGraph: {
    title: "Kenaura — Kenya, made personal",
    description: "Your Kenya. Your kind of adventure.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
