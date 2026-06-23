import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.canonicalUrl),
  title: "Hitesh Kotamraju | Azure Cloud, DevOps & Reliability Engineer",
  description:
    "Senior Azure cloud, DevOps and reliability engineer specialising in secure platforms, migrations, infrastructure automation and measurable reliability.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hitesh Kotamraju | Azure Cloud, DevOps & Reliability Engineer",
    description:
      "Secure Azure platforms, automated delivery, data integration and reliability engineering.",
    type: "profile",
    url: "/",
    siteName: "Hitesh Kotamraju",
  },
  twitter: {
    card: "summary",
    title: "Hitesh Kotamraju | Azure Cloud, DevOps & Reliability Engineer",
    description:
      "Secure Azure platforms, automated delivery, data integration and reliability engineering.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
