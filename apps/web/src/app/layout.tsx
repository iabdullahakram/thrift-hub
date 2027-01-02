import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { MarketplaceProvider } from "@/features/marketplace/components/marketplace-provider";
import { MotionProvider } from "@/components/ui/motion-provider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-manrope",
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-noto-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Thrift Hub — New & Pre-Loved Marketplace",
    template: "%s | Thrift Hub",
  },
  description:
    "Discover new and pre-loved fashion, electronics and everyday finds on Thrift Hub, an academic marketplace prototype.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${notoUrdu.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink">
        <MotionProvider>
          <MarketplaceProvider>
            <a className="skip-link" href="#main-content">Skip to main content</a>
            <Navbar />
            <main id="main-content">{children}</main>
            <SiteFooter />
          </MarketplaceProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
