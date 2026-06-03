import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://swiftzone-fm.com"
  ),
  title: "Swift Zone Facilities Management | UAE Workforce Solutions",
  description:
    "Skilled, semi-skilled and specialized manpower deployment for construction, marine, maintenance and industrial projects across the UAE.",
  keywords: [
    "manpower supply UAE",
    "construction workforce",
    "marine repair manpower",
    "facilities management",
    "staffing solutions",
    "labour supply UAE",
  ],
  openGraph: {
    title: "Swift Zone Facilities Management",
    description:
      "Reliable Workforce Solutions for UAE Construction & Marine Industries",
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Swift Zone Facilities Management",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swift Zone Facilities Management | UAE Workforce Solutions",
    description:
      "Reliable Workforce Solutions for UAE Construction & Marine Industries",
  },
  alternates: {
    canonical: "/",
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
      className={`${inter.variable} ${interTight.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
