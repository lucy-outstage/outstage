import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://outstage.com"),
  title: {
    default: "Outstage — GTM systems for complex B2B companies",
    template: "%s — Outstage",
  },
  description:
    "Outstage helps fintech, SaaS, telecom, AI, and infrastructure companies turn complex products, people, and ecosystems into visible, trusted, pipeline-generating GTM systems.",
  openGraph: {
    title: "Outstage — GTM systems for complex B2B companies",
    description:
      "Outstage helps fintech, SaaS, telecom, AI, and infrastructure companies turn complex products, people, and ecosystems into visible, trusted, pipeline-generating GTM systems.",
    type: "website",
    url: "https://outstage.com",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-ink antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
