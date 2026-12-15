import type { Metadata, Viewport } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { TourProvider } from "@/components/Tour";
import { ConceptBar } from "@/components/ConceptBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Central District Community Preservation & Development Authority (CDCPDA)",
    template: "%s | CDCPDA",
  },
  description:
    "The Central District Community Preservation & Development Authority (CDCPDA) owns and stewards The McKinney Center for Community & Economic Development at 2120 S Jackson St, Seattle. Concept demo by Skyline Devs.",
  openGraph: {
    title: "CDCPDA | The McKinney Center for Community & Economic Development",
    description:
      "Interactive website concept built by Skyline Devs for the CDCPDA website redesign RFP—featuring all 15 scoped pages, Staff CMS, and live conversion tracking.",
    type: "website",
    siteName: "CDCPDA Concept Demo · Skyline Devs",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0c3324" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${publicSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <StoreProvider>
          <TourProvider>
          <ConceptBar />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
          </TourProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
