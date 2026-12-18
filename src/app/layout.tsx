import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zonnetix — Training Management Platform for Coaching & Education Businesses",
  description:
    "Zonnetix is the all-in-one cloud platform for coaching and education businesses. Manage students, instructors, sessions, billing, attendance and analytics — whether you run a tuition centre, music school, sports academy or personal coaching practice.",
  metadataBase: new URL("https://zonnetix.example.com"),
  openGraph: {
    title: "Zonnetix — Training Management Platform",
    description:
      "Manage learners, instructors, scheduling, billing and multi-branch operations with purpose-built SaaS for coaching and education businesses.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${dmSans.variable}`}>
        <Navbar />
        {/* Makes room for the promo banner in the fixed header */}
        <div aria-hidden className="h-(--promo-height)" />
        {children}
        <Footer />
      </body>
    </html>
  );
}
