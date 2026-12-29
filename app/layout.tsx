
import type { Metadata, Viewport } from "next";

import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ddpspithuwala.in"
  ),

  title: {
    default: "D.D. Public School | Pithuwala, Dehradun",
    template: "%s | D.D. Public School",
  },

  description:
    "D.D. Public School, Pithuwala, Dehradun – Learning Today, Leading Tomorrow. Explore quality education, admissions, academics, activities and student development.",

  applicationName: "D.D. Public School",

  keywords: [
    "D.D. Public School",
    "DDPS Pithuwala",
    "DDPS Dehradun",
    "School in Pithuwala",
    "CBSE School Dehradun",
    "School Admissions Dehradun",
  ],

  openGraph: {
    title: "D.D. Public School | Pithuwala, Dehradun",
    description:
      "Learning Today, Leading Tomorrow. Discover D.D. Public School, Pithuwala, Dehradun.",
    url: "https://ddpspithuwala.in",
    siteName: "D.D. Public School",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />

        <main>{children}</main>

        <Footer />

        <FloatingContact />
      </body>
    </html>
  );
}
