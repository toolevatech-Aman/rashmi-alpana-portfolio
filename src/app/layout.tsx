import type { Metadata } from "next";
import { Playfair_Display, DM_Mono, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Rashmi Alpana — SEO Manager · Digital Marketer · AI-Powered Growth",
  description:
    "6+ years driving organic growth at scale — from industrial B2B platforms to global bike brands. SEO systems that compound: programmatic pages, AI content workflows, and search architectures that outrank and out-convert.",
  keywords: [
    "SEO Manager",
    "Digital Marketing",
    "AI-Powered SEO",
    "Programmatic SEO",
    "GEO Strategy",
    "Rashmi Alpana",
  ],
  authors: [{ name: "Rashmi Alpana" }],
  openGraph: {
    title: "Rashmi Alpana — SEO Manager · Digital Marketer",
    description:
      "6+ years driving organic growth at scale — programmatic pages, AI content workflows, and search architectures.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmMono.variable} ${inter.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
