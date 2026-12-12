import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  // TODO: set NEXT_PUBLIC_SITE_URL to your production domain when deploying.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://kenjidecena.com"),
  title: {
    default: "Kenji Decena: Connect. Protect. Engineer.",
    template: "%s | Kenji Decena",
  },
  description:
    "Professional portfolio of Kenji Decena: Software Development & Technical Solutions, and Network Infrastructure, Cybersecurity & IT Operations. Two disciplines, one professional identity.",
  keywords: [
    "Kenji Decena",
    "Information Technology",
    "Network Infrastructure",
    "Cybersecurity",
    "Systems Administration",
    "Wazuh",
    "FortiGate",
    "CCNA",
  ],
  authors: [{ name: "Kenji Decena" }],
  openGraph: {
    title: "Kenji Decena: Connect. Protect. Engineer.",
    description:
      "Building practical capabilities across network infrastructure, IT operations, systems administration, and cybersecurity.",
    type: "website",
    images: [{ url: "/images/hero-presenting.jpg", width: 2400, height: 1600, alt: "Kenji Decena presenting his research project" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${figtree.variable} ${sourceSerif.variable}`}>
      <body>
        <ScrollProgress />
        <SiteHeader />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
