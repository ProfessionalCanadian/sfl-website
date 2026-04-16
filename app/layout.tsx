import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Summit Forge Labs — Build. Automate. Scale.",
  description:
    "Summit Forge Labs delivers precision 3D printing, custom app development, and end-to-end AI automation & integration for businesses ready to operate at the next level.",
  keywords: ["3D printing", "app development", "AI automation", "AI integration", "Calgary", "Summit Forge Labs"],
  openGraph: {
    title: "Summit Forge Labs — Build. Automate. Scale.",
    description: "Precision manufacturing, custom software, and intelligent automation — all under one roof.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
